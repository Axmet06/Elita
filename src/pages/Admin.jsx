import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase, supabaseAdmin } from '../utils/supabaseClient';
import { notify } from '../utils/notify.jsx';

const Admin = () => {
  const { t, i18n } = useTranslation();
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  
  // Product management states
  const [products, setProducts] = useState([]);
  const [productLoading, setProductLoading] = useState(false);
  const [productError, setProductError] = useState('');
  
  // Review management states
  const [reviews, setReviews] = useState([]);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');
  
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'products', or 'reviews'
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name_ru: '',
    name_ky: '',
    description_ru: '',
    description_ky: '',
    price: '',
    image: '',
    category: ''
  });

  useEffect(() => {
    fetchOrders();
    fetchProducts();
    fetchReviews();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      // Use admin client to fetch all orders (bypasses RLS policies)
      const { data, error } = await supabaseAdmin
        .from('orders')
        .select('*');

      if (error) {
        setError('Ошибка при загрузке заказов: ' + error.message);
      } else {
        setOrders(data);
        setFilteredOrders(data);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Ошибка при загрузке заказов: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      setProductLoading(true);
      setProductError('');
      
      // First try to get from Mock API
      const response = await fetch('https://68f6217e6b852b1d6f1624d8.mockapi.io/api/products');
      
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
        // Fallback to seed data
        const seedResponse = await fetch('/seed/products.json');
        if (seedResponse.ok) {
          const data = await seedResponse.json();
          setProducts(data);
        } else {
          throw new Error('Не удалось загрузить продукты');
        }
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setProductError('Ошибка при загрузке продуктов: ' + error.message);
    } finally {
      setProductLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      setReviewLoading(true);
      setReviewError('');
      
      console.log('Fetching reviews from Supabase...');
      // Use admin client to fetch all reviews (bypasses RLS policies)
      const { data, error } = await supabaseAdmin
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      console.log('Supabase reviews response:', { data, error });
      
      if (data) {
        console.log('Review data types:', data.map(r => ({ id: r.id, idType: typeof r.id })));
      }
      
      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setReviewError('Ошибка при загрузке отзывов: ' + error.message);
    } finally {
      setReviewLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      // Use admin client to update order status (bypasses RLS policies)
      const { data, error } = await supabaseAdmin
        .from('orders')
        .update({ status })
        .eq('id', orderId);

      if (error) {
        notify.error(error.message);
      } else {
        // Update local state
        setOrders(orders.map(order => 
          order.id === orderId ? { ...order, status } : order
        ));
        
        // Apply filter if needed
        if (filter !== 'all') {
          setFilteredOrders(prev => 
            prev.map(order => 
              order.id === orderId ? { ...order, status } : order
            ).filter(order => order.status === filter)
          );
        } else {
          setFilteredOrders(orders.map(order => 
            order.id === orderId ? { ...order, status } : order
          ));
        }
        
        notify.success(t('statusUpdated'));
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      notify.error(t('errorUpdatingStatus'));
    }
  };

  const handleFilterChange = (status) => {
    setFilter(status);
    if (status === 'all') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(order => order.status === status));
    }
  };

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

  // Product management functions
  const openProductModal = (product = null) => {
    if (product) {
      setCurrentProduct(product);
      setProductForm({
        name_ru: product.name_ru || '',
        name_ky: product.name_ky || '',
        description_ru: product.description_ru || '',
        description_ky: product.description_ky || '',
        price: product.price || '',
        image: product.image || '',
        category: product.category || ''
      });
    } else {
      setCurrentProduct(null);
      setProductForm({
        name_ru: '',
        name_ky: '',
        description_ru: '',
        description_ky: '',
        price: '',
        image: '',
        category: ''
      });
    }
    setIsProductModalOpen(true);
  };

  const closeProductModal = () => {
    setIsProductModalOpen(false);
    setCurrentProduct(null);
  };

  const handleProductFormChange = (e) => {
    const { name, value } = e.target;
    setProductForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (currentProduct) {
        // Update existing product
        const response = await fetch(`https://68f6217e6b852b1d6f1624d8.mockapi.io/api/products/${currentProduct.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...productForm,
            price: parseFloat(productForm.price)
          })
        });
        
        if (response.ok) {
          notify.success('Продукт успешно обновлен');
          closeProductModal();
          fetchProducts();
        } else {
          throw new Error('Не удалось обновить продукт');
        }
      } else {
        // Create new product
        const response = await fetch('https://68f6217e6b852b1d6f1624d8.mockapi.io/api/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...productForm,
            price: parseFloat(productForm.price)
          })
        });
        
        if (response.ok) {
          notify.success('Продукт успешно добавлен');
          closeProductModal();
          fetchProducts();
        } else {
          throw new Error('Не удалось добавить продукт');
        }
      }
    } catch (error) {
      console.error('Error saving product:', error);
      notify.error('Ошибка при сохранении продукта: ' + error.message);
    }
  };

  const deleteProduct = async (productId) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот продукт?')) {
      return;
    }
    
    try {
      const response = await fetch(`https://68f6217e6b852b1d6f1624d8.mockapi.io/api/products/${productId}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        notify.success('Продукт успешно удален');
        fetchProducts();
      } else {
        throw new Error('Не удалось удалить продукт');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      notify.error('Ошибка при удалении продукта: ' + error.message);
    }
  };

  // Review management functions
  const deleteReview = async (reviewId) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот отзыв?')) {
      return;
    }
    
    try {
      console.log('Attempting to delete review with ID:', reviewId);
      
      // Use admin client to delete the review (bypasses RLS policies)
      const { error } = await supabaseAdmin
        .from('reviews')
        .delete()
        .eq('id', reviewId);

      console.log('Supabase delete error:', error);
      
      if (error) {
        console.error('Error deleting review:', error);
        notify.error('Не удалось удалить отзыв: ' + error.message);
      } else {
        console.log('Review deleted successfully');
        notify.success('Отзыв успешно удален');
      }
      
      // Always refresh reviews to update the UI
      fetchReviews();
    } catch (error) {
      console.error('Exception in deleteReview:', error);
      notify.error('Ошибка при удалении отзыва: ' + error.message);
      // Still try to refresh in case of partial success
      fetchReviews();
    }
  };

  const renderStars = (rating) => '⭐'.repeat(rating) + '☆'.repeat(5 - rating);

  if (loading && activeTab === 'orders') {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
        <p className="text-xl text-gray-600">{t('loading')}</p>
      </div>
    );
  }

  if (productLoading && activeTab === 'products') {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
        <p className="text-xl text-gray-600">{t('loading')}</p>
      </div>
    );
  }

  if (reviewLoading && activeTab === 'reviews') {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
        <p className="text-xl text-gray-600">{t('loading')}</p>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800 font-heading">
          {t('adminPanel')}
        </h1>
        <div className="mt-4 md:mt-0 flex gap-2">
          <button
            onClick={() => {
              fetchOrders();
              fetchProducts();
              fetchReviews();
            }}
            className="btn-secondary flex items-center px-6 py-3 transform hover:scale-105 transition-transform"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
            Обновить
          </button>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="mb-8 border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'orders'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Заказы
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'products'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Продукты
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'reviews'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Отзывы
          </button>
        </nav>
      </div>
      
      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <>
          {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-r-xl mb-6 animate-fadeIn">
              <p>{error}</p>
            </div>
          )}
          
          <div className="mb-8 flex flex-wrap gap-3">
            <button
              onClick={() => handleFilterChange('all')}
              className={`px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${
                filter === 'all' 
                  ? 'bg-primary-500 text-white shadow-soft' 
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {t('all')}
            </button>
            <button
              onClick={() => handleFilterChange('new')}
              className={`px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${
                filter === 'new' 
                  ? 'bg-yellow-500 text-white shadow-soft' 
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {t('new')}
            </button>
            <button
              onClick={() => handleFilterChange('processing')}
              className={`px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${
                filter === 'processing' 
                  ? 'bg-blue-500 text-white shadow-soft' 
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {t('processing')}
            </button>
            <button
              onClick={() => handleFilterChange('shipped')}
              className={`px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${
                filter === 'shipped' 
                  ? 'bg-purple-500 text-white shadow-soft' 
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {t('shipped')}
            </button>
            <button
              onClick={() => handleFilterChange('delivered')}
              className={`px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${
                filter === 'delivered' 
                  ? 'bg-green-500 text-white shadow-soft' 
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {t('delivered')}
            </button>
            <button
              onClick={() => handleFilterChange('notified')}
              className={`px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${
                filter === 'notified' 
                  ? 'bg-indigo-500 text-white shadow-soft' 
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              Уведомлен
            </button>
          </div>
          
          <div className="card rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-6 font-semibold">ID</th>
                    <th className="text-left p-6 font-semibold">{t('name')}</th>
                    <th className="text-left p-6 font-semibold">{t('phone')}</th>
                    <th className="text-left p-6 font-semibold">{t('address')}</th>
                    <th className="text-left p-6 font-semibold">{t('total')}</th>
                    <th className="text-left p-6 font-semibold">{t('orderStatus')}</th>
                    <th className="text-left p-6 font-semibold">{t('changeStatus')}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(order => (
                    <React.Fragment key={order.id}>
                      <tr className="border-b hover:bg-gray-50 transition-colors">
                        <td className="p-6 font-bold">#{order.id}</td>
                        <td className="p-6">{order.name}</td>
                        <td className="p-6">{order.phone}</td>
                        <td className="p-6">{order.address}</td>
                        <td className="p-6 font-bold text-primary-600">{order.total_amount} {t('kg')}</td>
                        <td className="p-6">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                            {getStatusText(order.status)}
                          </span>
                        </td>
                        <td className="p-6">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className="form-input py-2 px-3 text-sm"
                          >
                            <option value="new">{t('new')}</option>
                            <option value="processing">{t('processing')}</option>
                            <option value="shipped">{t('shipped')}</option>
                            <option value="delivered">{t('delivered')}</option>
                            <option value="notified">Уведомлен</option>
                          </select>
                        </td>
                      </tr>
                      {order.order_items && order.order_items.length > 0 && (
                        <tr className="bg-gray-50">
                          <td colSpan="7" className="p-6">
                            <div className="ml-4">
                              <h4 className="font-bold mb-3">{t('products')}:</h4>
                              <ul className="space-y-2">
                                {order.order_items.map(item => (
                                  <li key={item.id} className="flex justify-between">
                                    <span>
                                      {item.products ? (item.products[`name_${i18n.language}`] || item.products.name_ru) : 'Неизвестный товар'} - {item.quantity} {i18n.language === 'ru' ? 'шт.' : 'дана'}
                                    </span>
                                    <span className="font-medium">
                                      {item.price * item.quantity} {t('kg')}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
            
            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                  </svg>
                </div>
                <p className="text-gray-600">{t('noOrdersFound')}</p>
              </div>
            )}
          </div>
        </>
      )}
      
      {/* Products Tab */}
      {activeTab === 'products' && (
        <>
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Управление продуктами</h2>
            <button
              onClick={() => openProductModal()}
              className="btn-primary flex items-center px-6 py-3 transform hover:scale-105 transition-transform"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              Добавить продукт
            </button>
          </div>
          
          {productError && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-r-xl mb-6 animate-fadeIn">
              <p>{productError}</p>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <div key={product.id} className="card rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-gray-800">{product[`name_${i18n.language}`] || product.name_ru}</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => openProductModal(product)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                        </svg>
                      </button>
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product[`description_${i18n.language}`] || product.description_ru}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-primary-600 font-bold">{product.price} {t('kg')}</span>
                    <span className="text-sm text-gray-500">{product.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {products.length === 0 && !productLoading && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                </svg>
              </div>
              <p className="text-gray-600">Продукты не найдены</p>
            </div>
          )}
        </>
      )}
      
      {/* Reviews Tab */}
      {activeTab === 'reviews' && (
        <>
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Управление отзывами</h2>
          </div>
          
          {reviewError && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-r-xl mb-6 animate-fadeIn">
              <p>{reviewError}</p>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map(review => (
              <div key={review.id} className="card rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-gray-800">{review.name}</h3>
                    <button
                      onClick={() => {
                        console.log('Delete button clicked for review ID:', review.id, typeof review.id);
                        deleteReview(review.id);
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                    </button>
                  </div>
                  <p className="text-yellow-500 mb-3 text-xl">{renderStars(review.rating)}</p>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {review.text}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(review.created_at).toLocaleDateString('ru-RU')}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {reviews.length === 0 && !reviewLoading && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                </svg>
              </div>
              <p className="text-gray-600">Отзывы не найдены</p>
            </div>
          )}
        </>
      )}
      
      {/* Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {currentProduct ? 'Редактировать продукт' : 'Добавить продукт'}
                </h2>
                <button
                  onClick={closeProductModal}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
              
              <form onSubmit={handleProductSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Название (RU)
                    </label>
                    <input
                      type="text"
                      name="name_ru"
                      value={productForm.name_ru}
                      onChange={handleProductFormChange}
                      className="form-input w-full"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Название (KY)
                    </label>
                    <input
                      type="text"
                      name="name_ky"
                      value={productForm.name_ky}
                      onChange={handleProductFormChange}
                      className="form-input w-full"
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Описание (RU)
                    </label>
                    <textarea
                      name="description_ru"
                      value={productForm.description_ru}
                      onChange={handleProductFormChange}
                      rows="3"
                      className="form-input w-full"
                      required
                    ></textarea>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Описание (KY)
                    </label>
                    <textarea
                      name="description_ky"
                      value={productForm.description_ky}
                      onChange={handleProductFormChange}
                      rows="3"
                      className="form-input w-full"
                      required
                    ></textarea>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Цена
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={productForm.price}
                      onChange={handleProductFormChange}
                      className="form-input w-full"
                      required
                      min="0"
                      step="0.01"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Категория
                    </label>
                    <input
                      type="text"
                      name="category"
                      value={productForm.category}
                      onChange={handleProductFormChange}
                      className="form-input w-full"
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Изображение (URL)
                    </label>
                    <input
                      type="text"
                      name="image"
                      value={productForm.image}
                      onChange={handleProductFormChange}
                      className="form-input w-full"
                      placeholder="/images/product-image.png"
                    />
                  </div>
                </div>
                
                <div className="flex justify-end gap-4">
                  <button
                    type="button"
                    onClick={closeProductModal}
                    className="btn-secondary px-6 py-3"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    className="btn-primary px-6 py-3"
                  >
                    {currentProduct ? 'Обновить' : 'Добавить'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;