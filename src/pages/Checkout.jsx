import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { supabase } from '../utils/supabaseClient';
import { notify } from '../utils/notify.jsx';
import { ordersApi } from '../api/orders';
import { sendOrderNotification } from '../utils/telegramService';
import { sendSMS } from '../utils/twilioService';

const Checkout = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { cart, getTotalItems, getTotalPrice, clearCart } = useCart();
  const { user } = useUser();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    comment: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderError, setOrderError] = useState('');

  useEffect(() => {
    // Prefill form with user data if available
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.user_metadata?.name || '',
        phone: user.user_metadata?.phone || '',
        address: user.user_metadata?.address || ''
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (cart.length === 0) {
      setOrderError(t('emptyCart'));
      return;
    }
    
    if (!formData.name || !formData.phone || !formData.address) {
      setOrderError(t('orderFailed') + ': ' + (i18n.language === 'ru' ? 'Заполните все обязательные поля' : 'Милдеттүү талааларды толтуруңуз'));
      return;
    }
    
    setIsSubmitting(true);
    setOrderError('');
    
    try {
      // Create order in Supabase
      const orderData = {
        user_id: user?.id || null,
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        comment: formData.comment,
        total: getTotalPrice(), // Changed from total_amount to total to match the database schema
        items: cart
      };
      
      const result = await ordersApi.create(orderData);
      
      // The ordersApi.create method throws an error if it fails, so if we get here, it succeeded
      // Remove the check for result.success since the API doesn't return that property
      
      // Send notification to Telegram
      const orderNotificationData = {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        comment: formData.comment,
        items: cart.map(item => ({
          name: item[`name_${i18n.language}`] || item.name_ru || item.name,
          quantity: item.quantity,
          price: item.price
        })),
        total: getTotalPrice()
      };
      
      await sendOrderNotification(orderNotificationData);
      
      // Send SMS to customer
      if (formData.phone) {
        const smsMessage = i18n.language === 'ru' 
          ? `✅ Спасибо за заказ, ${formData.name}! Сумма: ${getTotalPrice()} KGS. Мы скоро свяжемся с вами.`
          : `✅ Спасибо за заказ, ${formData.name}! Сумма: ${getTotalPrice()} KGS. Мы скоро свяжемся с вами.`;
        
        const smsResult = await sendSMS(formData.phone, smsMessage);
        if (!smsResult.success) {
          console.warn('Failed to send SMS:', smsResult.error);
        }
      }
      
      // Clear cart and show success message
      clearCart();
      setOrderSuccess(true);
      notify.success(t('orderSuccess'));
    } catch (error) {
      console.error('Error submitting order:', error);
      setOrderError(t('orderFailed') + ': ' + (error.message || (i18n.language === 'ru' ? 'Произошла ошибка при оформлении заказа' : 'Заказ берүүдө ката кетти')));
      notify.error(t('orderFailed'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="text-center py-12 fade-in">
        <div className="card max-w-md mx-auto p-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 font-heading">
            {t('orderSuccess')}
          </h2>
          <p className="text-gray-600 mb-8">
            {i18n.language === 'ru' 
              ? 'Ваш заказ успешно оформлен. Мы свяжемся с вами в ближайшее время.' 
              : 'Сиздин заказ ийгиликтүү берилди. Биз сиз менен жакын арада байланышабыз.'}
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary px-8 py-4 text-lg transform hover:scale-105 transition-transform"
          >
            {t('backToHome')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto fade-in">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 font-heading">
        {t('checkoutTitle')}
      </h1>
      
      {cart.length === 0 && (
        <div className="card text-center p-8">
          <p className="text-xl text-gray-600 mb-8">
            {t('emptyCart')}
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary px-8 py-4 text-lg transform hover:scale-105 transition-transform"
          >
            {t('continueShopping')}
          </button>
        </div>
      )}
      
      {cart.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 font-heading">
              {i18n.language === 'ru' ? 'Ваши данные' : 'Сиздин маалыматтарыңыз'}
            </h2>
            
            {orderError && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-r-xl mb-6 animate-fadeIn">
                <p>{orderError}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="form-label" htmlFor="name">
                  {t('name')} *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="mb-6">
                <label className="form-label" htmlFor="phone">
                  {t('phone')} *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="mb-6">
                <label className="form-label" htmlFor="address">
                  {t('address')} *
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="4"
                  className="form-input"
                  required
                ></textarea>
              </div>
              
              <div className="mb-8">
                <label className="form-label" htmlFor="comment">
                  {t('comment')}
                </label>
                <textarea
                  id="comment"
                  name="comment"
                  value={formData.comment}
                  onChange={handleChange}
                  rows="4"
                  className="form-input"
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  isSubmitting 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'btn-primary transform hover:scale-105'
                }`}
              >
                {isSubmitting 
                  ? (i18n.language === 'ru' ? 'Отправка...' : 'Жөнөтүү...') 
                  : t('placeOrder')}
              </button>
            </form>
          </div>
          
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 font-heading">
              {i18n.language === 'ru' ? 'Ваш заказ' : 'Сиздин заказ'}
            </h2>
            
            <div className="space-y-6 mb-8">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center pb-4 border-b border-gray-100 hover:bg-gray-50 p-2 rounded-lg transition-colors">
                  <div className="flex items-center">
                    <img 
                      src={item.image} 
                      alt={item[`name_${i18n.language}`] || item.name_ru || item.name} 
                      className="w-16 h-16 object-cover rounded-lg mr-4 shadow-md"
                    />
                    <div>
                      <h3 className="font-bold">{item[`name_${i18n.language}`] || item.name_ru || item.name}</h3>
                      <p className="text-gray-600 text-sm">
                        {item.quantity} {i18n.language === 'ru' ? 'шт.' : 'дана'} × {item.price} {t('kg')}
                      </p>
                    </div>
                  </div>
                  <div className="font-bold text-primary-600">
                    {item.price * item.quantity} {t('kg')}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-200 pt-6">
              <div className="flex justify-between text-xl font-bold mb-2">
                <span>{t('total')}:</span>
                <span className="text-primary-600">{getTotalPrice()} {t('kg')}</span>
              </div>
              <p className="text-gray-600 text-sm mb-6">
                * {i18n.language === 'ru' ? 'Доставка осуществляется в течение 1-2 рабочих дней' : 'Жеткизүү 1-2 жумуш күнү ичинде жүзгө ашырылат'}
              </p>
              
              {/* Order summary cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-primary-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-primary-700">Способ оплаты</p>
                  <p className="font-bold">Наличные</p>
                </div>
                <div className="bg-primary-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-primary-700">Доставка</p>
                  <p className="font-bold">Бесплатно</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl p-4 text-center">
                <p className="font-bold text-lg">Спасибо за выбор Elita Shop!</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;