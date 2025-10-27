import React from 'react';
import { useTranslation } from 'react-i18next';
import { notify } from '../utils/notify.jsx';

const OrderCard = ({ order, onReorder }) => {
  const { t, i18n } = useTranslation();

  const getStatusText = (status) => {
    switch (status) {
      case 'new': return t('new');
      case 'processing': return t('processing');
      case 'shipped': return t('shipped');
      case 'delivered': return t('delivered');
      case 'notified': return 'Уведомлен';
      default: return status;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'notified': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleReorder = () => {
    if (order.order_items && order.order_items.length > 0) {
      order.order_items.forEach(item => {
        const product = {
          id: item.product_id,
          name_ru: item.products?.name_ru,
          name_ky: item.products?.name_ky,
          price: item.price,
          image: item.products?.image || `https://picsum.photos/200/200?random=${item.product_id}`
        };
        addToCart(product, item.quantity);
      });
      notify.success(t('reorderSuccess'));
      if (onReorder) onReorder();
    }
  };

  return (
    <div className="card rounded-2xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-1">
            {t('order')} #{order.id}
          </h3>
          <p className="text-gray-600">
            {new Date(order.created_at).toLocaleDateString(i18n.language === 'ru' ? 'ru-RU' : 'ky-KG')}
          </p>
        </div>
        <div className="mt-2 md:mt-0">
          <span className={`px-4 py-2 rounded-full text-sm font-bold ${getStatusColor(order.status)}`}>
            {getStatusText(order.status)}
          </span>
        </div>
      </div>
      
      <div className="mb-6">
        <h4 className="font-bold text-gray-800 mb-3">{t('products')}:</h4>
        <ul className="space-y-3">
          {order.order_items && order.order_items.map(item => (
            <li key={item.id} className="flex justify-between items-center pb-2 border-b border-gray-100">
              <div>
                <span className="font-medium">
                  {item.products ? (item.products[`name_${i18n.language}`] || item.products.name_ru || item.products.name) : 'Неизвестный товар'}
                </span>
                <span className="text-gray-500 ml-2">× {item.quantity}</span>
              </div>
              <span className="font-bold text-primary-600">{item.price * item.quantity} {t('kg')}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <span className="text-xl font-bold text-primary-600">
            {t('total')}: {order.total_amount} {t('kg')}
          </span>
        </div>
        <button
          onClick={handleReorder}
          className="btn-success px-6 py-3 transform hover:scale-105 transition-transform"
        >
          {t('reorder')}
        </button>
      </div>
    </div>
  );
};

export default OrderCard;