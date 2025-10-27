import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getTotalItems, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center py-12 fade-in">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          {t('emptyCart')}
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          {i18n.language === 'ru' 
            ? 'В вашей корзине пока нет товаров.' 
            : 'Сиздин себетиңизде азырынча продукция жок.'}
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn-primary px-8 py-4 text-lg transform hover:scale-105 transition-transform"
        >
          {t('continueShopping')}
        </button>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 font-heading">
        {t('cart')}
      </h1>
      
      <div className="card rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-6 font-semibold">{t('productName')}</th>
                <th className="text-left p-6 font-semibold">{t('price')}</th>
                <th className="text-left p-6 font-semibold">{t('quantity')}</th>
                <th className="text-left p-6 font-semibold">{t('total')}</th>
                <th className="text-left p-6 font-semibold"></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, index) => (
                <tr key={item.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-6">
                    <div className="flex items-center">
                      <img 
                        src={item.image} 
                        alt={item[`name_${i18n.language}`] || item.name_ru} 
                        className="w-20 h-20 object-cover mr-6 rounded-xl shadow-md"
                      />
                      <span className="font-medium">{item[`name_${i18n.language}`] || item.name_ru}</span>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="font-bold text-primary-600">{item.price} {t('kg')}</span>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center">
                      <button 
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="px-4 py-2 bg-gray-100 rounded-l-lg hover:bg-gray-200 transition-colors font-bold transform hover:scale-110"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 bg-gray-50 font-bold min-w-[50px] text-center">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-4 py-2 bg-gray-100 rounded-r-lg hover:bg-gray-200 transition-colors font-bold transform hover:scale-110"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="font-bold text-xl text-primary-600">{item.price * item.quantity} {t('kg')}</span>
                  </td>
                  <td className="p-6">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 font-medium transition-colors transform hover:scale-110"
                    >
                      {t('remove')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-8 bg-gray-50">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div className="mb-6 md:mb-0">
              <p className="text-gray-600">
                {getTotalItems()} {getTotalItems() === 1 ? 'товар' : getTotalItems() < 5 ? 'товара' : 'товаров'} в корзине
              </p>
            </div>
            <div className="text-right">
              <p className="text-gray-600 mb-2">Итого к оплате</p>
              <p className="text-3xl font-bold text-primary-600">
                {getTotalPrice()} {t('kg')}
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={() => navigate('/')}
              className="btn-secondary flex-1 py-4 text-lg transform hover:scale-105 transition-transform"
            >
              {t('continueShopping')}
            </button>
            <button
              onClick={() => navigate('/checkout')}
              className="btn-success flex-1 py-4 text-lg transform hover:scale-105 transition-transform"
            >
              {t('proceedToCheckout')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;