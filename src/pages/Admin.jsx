import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabaseAdmin } from '../utils/supabaseClient';
import { notify } from '../utils/notify.jsx';

const Admin = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  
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
  
  // News management states
  const [news, setNews] = useState([]);
  const [newsLoading, setNewsLoading] = useState(false);
  const [newsError, setNewsError] = useState('');
  const [showNewsForm, setShowNewsForm] = useState(false);
  const [editingNewsItem, setEditingNewsItem] = useState(null);
  const [newsFormData, setNewsFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    image: '',
    category: '',
    date: new Date().toISOString().slice(0, 16)
  });
  
  const [activeTab, setActiveTab] = useState('orders');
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

  // Check admin access - SIMPLIFIED
  useEffect(() => {
    const adminAuth = localStorage.getItem('adminAuth');
    const loginTime = localStorage.getItem('adminLoginTime');
    
    if (!adminAuth || adminAuth !== 'true') {
      navigate('/admin/login');
      return;
    }
    
    // Check session expiry (24 hours)
    if (loginTime) {
      const timeDiff = Date.now() - parseInt(loginTime);
      if (timeDiff > 86400000) { // 24 hours
        localStorage.removeItem('adminAuth');
        localStorage.removeItem('adminLoginTime');
        notify.error('Сессия истекла');
        navigate('/admin/login');
        return;
      }
    }
    
    // Load data only after auth check
    fetchOrders();
    fetchProducts();
    fetchReviews();
    fetchNews();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('adminLoginTime');
    notify.success('Вы успешно вышли из системы');
    navigate('/admin/login');
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabaseAdmin
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setError('Ошибка при загрузке заказов: ' + error.message);
      } else {
        setOrders(data || []);
        setFilteredOrders(data || []);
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
      
      const response = await fetch('https://68f6217e6b852b1d6f1624d8.mockapi.io/api/products');
      
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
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
      
      const { data, error } = await supabaseAdmin
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setReviewError('Ошибка при загрузке отзывов: ' + error.message);
    } finally {
      setReviewLoading(false);
    }
  };

  const fetchNews = async () => {
    try {
      setNewsLoading(true);
      setNewsError('');
      
      const { data, error } = await supabaseAdmin
        .from('news')
        .select('id, title, excerpt, image, category, date')
        .order('date', { ascending: false });
      
      if (error) throw error;
      setNews(data || []);
    } catch (error) {
      console.error('Error fetching news:', error);
      setNewsError('Ошибка при загрузке новостей: ' + error.message);
    } finally {
      setNewsLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const { error } = await supabaseAdmin
        .from('orders')
        .update({ status })
        .eq('id', orderId);

      if (error) {
        notify.error(error.message);
      } else {
        setOrders(orders.map(order => 
          order.id === orderId ? { ...order, status } : order
        ));
        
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
        
        notify.success('Статус обновлен');
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      notify.error('Ошибка обновления статуса');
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
      case 'new': return 'Новый';
      case 'processing': return 'В обработке';
      case 'shipped': return 'Отправлен';
      case 'delivered': return 'Доставлен';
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

  const deleteReview = async (reviewId) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот отзыв?')) {
      return;
    }
    
    try {
      const { error } = await supabaseAdmin
        .from('reviews')
        .delete()
        .eq('id', reviewId);
      
      if (error) {
        console.error('Error deleting review:', error);
        notify.error('Не удалось удалить отзыв: ' + error.message);
      } else {
        notify.success('Отзыв успешно удален');
      }
      
      fetchReviews();
    } catch (error) {
      console.error('Exception in deleteReview:', error);
      notify.error('Ошибка при удалении отзыва: ' + error.message);
      fetchReviews();
    }
  };

  // News management functions
  const handleCreateNews = () => {
    setEditingNewsItem(null);
    setNewsFormData({
      title: '',
      excerpt: '',
      content: '',
      image: '',
      category: '',
      date: new Date().toISOString().slice(0, 16)
    });
    setShowNewsForm(true);
  };

  const handleEditNews = (item) => {
    setEditingNewsItem(item);
    setNewsFormData({
      title: item.title || '',
      excerpt: item.excerpt || '',
      content: item.content || '',
      image: item.image || '',
      category: item.category || '',
      date: item.date ? item.date.slice(0, 16) : new Date().toISOString().slice(0, 16)
    });
    setShowNewsForm(true);
  };

  const handleDeleteNews = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить эту новость?')) return;

    try {
      const { error } = await supabaseAdmin
        .from('news')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      notify.success('Новость успешно удалена');
      fetchNews(); // Refresh the list
    } catch (err) {
      console.error('Error deleting news:', err);
      notify.error('Ошибка при удалении новости: ' + err.message);
    }
  };

  const handleNewsFormChange = (e) => {
    const { name, value } = e.target;
    setNewsFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNewsFormSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!newsFormData.title.trim() || !newsFormData.content.trim()) {
      notify.warn('Пожалуйста, заполните обязательные поля: заголовок и содержание');
      return;
    }

    try {
      let result;
      
      if (editingNewsItem) {
        // Update existing news
        result = await supabaseAdmin
          .from('news')
          .update({
            title: newsFormData.title,
            excerpt: newsFormData.excerpt,
            content: newsFormData.content,
            image: newsFormData.image,
            category: newsFormData.category,
            date: newsFormData.date
          })
          .eq('id', editingNewsItem.id);
      } else {
        // Create new news
        result = await supabaseAdmin
          .from('news')
          .insert([{
            title: newsFormData.title,
            excerpt: newsFormData.excerpt,
            content: newsFormData.content,
            image: newsFormData.image,
            category: newsFormData.category,
            date: newsFormData.date
          }]);
      }

      if (result.error) throw result.error;
      
      notify.success(editingNewsItem ? 'Новость успешно обновлена' : 'Новость успешно создана');
      setShowNewsForm(false);
      setEditingNewsItem(null);
      fetchNews(); // Refresh the list
    } catch (err) {
      console.error('Error saving news:', err);
      notify.error('Ошибка при сохранении новости: ' + err.message);
    }
  };

  const handleCancelNewsForm = () => {
    setShowNewsForm(false);
    setEditingNewsItem(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating) => '⭐'.repeat(rating) + '☆'.repeat(5 - rating);

  if (loading && activeTab === 'orders') {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
        <p className="text-xl text-gray-600">Загрузка...</p>
      </div>
    );
  }

  // Show news form if needed
  if (showNewsForm) {
    return (
      <div className="fade-in">
        {/* Header with logout button */}
        <div className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              {editingNewsItem ? 'Редактировать новость' : 'Добавить новость'}
            </h1>
            <button
              onClick={handleLogout}
              className="btn-secondary flex items-center px-4 py-2"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
              </svg>
              Выход
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <form onSubmit={handleNewsFormSubmit} className="bg-white rounded-2xl shadow-water p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Заголовок *</label>
                <input
                  type="text"
                  name="title"
                  value={newsFormData.title}
                  onChange={handleNewsFormChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                  placeholder="Введите заголовок новости"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Категория</label>
                <input
                  type="text"
                  name="category"
                  value={newsFormData.category}
                  onChange={handleNewsFormChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                  placeholder="Введите категорию"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Изображение (URL)</label>
                <input
                  type="text"
                  name="image"
                  value={newsFormData.image}
                  onChange={handleNewsFormChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Дата публикации</label>
                <input
                  type="datetime-local"
                  name="date"
                  value={newsFormData.date}
                  onChange={handleNewsFormChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                />
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 mb-2 font-medium">Краткое описание</label>
              <textarea
                name="excerpt"
                value={newsFormData.excerpt}
                onChange={handleNewsFormChange}
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                placeholder="Введите краткое описание новости"
              ></textarea>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 mb-2 font-medium">Содержание *</label>
              <textarea
                name="content"
                value={newsFormData.content}
                onChange={handleNewsFormChange}
                rows="8"
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                placeholder="Введите полное содержание новости"
              ></textarea>
            </div>
            
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={handleCancelNewsForm}
                className="px-6 py-2 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-[#0EA5E9] text-white rounded-xl hover:bg-[#0284c7] transition-colors"
              >
                {editingNewsItem ? 'Обновить новость' : 'Добавить новость'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {/* Header with logout button */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Админ-панель</h1>
          <button
            onClick={handleLogout}
            className="btn-secondary flex items-center px-4 py-2"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
            </svg>
            Выход
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('orders')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'orders'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Заказы
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'products'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Продукты
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'reviews'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Отзывы
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'news'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Новости
            </button>
          </nav>
        </div>

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <div className="mb-6 flex flex-wrap gap-2">
              <button
                onClick={() => handleFilterChange('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  filter === 'all'
                    ? 'bg-indigo-100 text-indigo-800'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                Все заказы
              </button>
              <button
                onClick={() => handleFilterChange('new')}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  filter === 'new'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                Новые
              </button>
              <button
                onClick={() => handleFilterChange('processing')}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  filter === 'processing'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                В обработке
              </button>
              <button
                onClick={() => handleFilterChange('shipped')}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  filter === 'shipped'
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                Отправленные
              </button>
              <button
                onClick={() => handleFilterChange('delivered')}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  filter === 'delivered'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                Доставленные
              </button>
            </div>

            {error ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800">{error}</p>
              </div>
            ) : (
              <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">ID</th>
                      <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Клиент</th>
                      <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Телефон</th>
                      <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Сумма</th>
                      <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Статус</th>
                      <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Действия</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {order.id}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {order.name || order.customer_name || 'Н/Д'}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {order.phone}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {order.total_amount} сом
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                          <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getStatusColor(order.status)}`}>
                            {getStatusText(order.status)}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className="form-input py-1 px-2 text-sm"
                          >
                            <option value="new">Новый</option>
                            <option value="processing">В обработке</option>
                            <option value="shipped">Отправлен</option>
                            <option value="delivered">Доставлен</option>
                            <option value="notified">Уведомлен</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                {filteredOrders.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-gray-600">Заказы не найдены</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="mb-6">
              <button
                onClick={() => openProductModal()}
                className="btn-primary"
              >
                Добавить продукт
              </button>
            </div>

            {productError ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800">{productError}</p>
              </div>
            ) : productLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
                <p className="text-xl text-gray-600">Загрузка продуктов...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <div key={product.id} className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          {product.image && (
                            <img className="h-20 w-20 rounded-md object-cover" src={product.image} alt={product.name_ru} />
                          )}
                        </div>
                        <div className="ml-4">
                          <h3 className="text-lg font-medium text-gray-900">{product.name_ru}</h3>
                          <p className="text-gray-500">{product.price} сом</p>
                        </div>
                      </div>
                      <div className="mt-4 flex space-x-3">
                        <button
                          onClick={() => openProductModal(product)}
                          className="btn-secondary text-sm"
                        >
                          Редактировать
                        </button>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          className="btn-secondary text-sm bg-red-100 text-red-800 hover:bg-red-200"
                        >
                          Удалить
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div>
            {reviewError ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800">{reviewError}</p>
              </div>
            ) : reviewLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
                <p className="text-xl text-gray-600">Загрузка отзывов...</p>
              </div>
            ) : (
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-white shadow rounded-lg p-6">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{review.name}</h3>
                        <div className="mt-1 flex items-center">
                          <div className="text-yellow-400">
                            {renderStars(review.rating)}
                          </div>
                          <span className="ml-2 text-sm text-gray-500">
                            {new Date(review.created_at).toLocaleDateString('ru-RU')}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteReview(review.id)}
                        className="btn-secondary bg-red-100 text-red-800 hover:bg-red-200"
                      >
                        Удалить
                      </button>
                    </div>
                    <p className="mt-4 text-gray-700">{review.text || review.comment}</p>
                  </div>
                ))}
                
                {reviews.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-gray-600">Отзывы не найдены</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* News Tab */}
        {activeTab === 'news' && (
          <div>
            <div className="mb-6">
              <button
                onClick={handleCreateNews}
                className="flex items-center px-4 py-2 bg-[#0EA5E9] text-white rounded-xl hover:bg-[#0284c7] transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                Добавить новость
              </button>
            </div>

            {newsError ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800">{newsError}</p>
              </div>
            ) : newsLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
                <p className="text-xl text-gray-600">Загрузка новостей...</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-water overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Заголовок</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Категория</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Дата</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Действия</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {news.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{item.title}</div>
                            <div className="text-sm text-gray-500 line-clamp-2">{item.excerpt}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-[#E0F2FE] text-[#0F172A]">
                              {item.category || 'Без категории'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(item.date)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button
                              onClick={() => handleEditNews(item)}
                              className="text-[#0EA5E9] hover:text-[#0284c7] mr-4"
                              title="Редактировать"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDeleteNews(item.id)}
                              className="text-red-600 hover:text-red-900"
                              title="Удалить"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  {news.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-gray-600">Новости отсутствуют</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              {currentProduct ? 'Редактировать продукт' : 'Добавить продукт'}
            </h2>
            <form onSubmit={handleProductSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="form-label">Название (RU)</label>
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
                  <label className="form-label">Название (KY)</label>
                  <input
                    type="text"
                    name="name_ky"
                    value={productForm.name_ky}
                    onChange={handleProductFormChange}
                    className="form-input w-full"
                    required
                  />
                </div>
                <div>
                  <label className="form-label">Описание (RU)</label>
                  <textarea
                    name="description_ru"
                    value={productForm.description_ru}
                    onChange={handleProductFormChange}
                    className="form-input w-full"
                    rows="3"
                  ></textarea>
                </div>
                <div>
                  <label className="form-label">Описание (KY)</label>
                  <textarea
                    name="description_ky"
                    value={productForm.description_ky}
                    onChange={handleProductFormChange}
                    className="form-input w-full"
                    rows="3"
                  ></textarea>
                </div>
                <div>
                  <label className="form-label">Цена</label>
                  <input
                    type="number"
                    name="price"
                    value={productForm.price}
                    onChange={handleProductFormChange}
                    className="form-input w-full"
                    required
                  />
                </div>
                <div>
                  <label className="form-label">Изображение (URL)</label>
                  <input
                    type="text"
                    name="image"
                    value={productForm.image}
                    onChange={handleProductFormChange}
                    className="form-input w-full"
                  />
                </div>
                <div>
                  <label className="form-label">Категория</label>
                  <input
                    type="text"
                    name="category"
                    value={productForm.category}
                    onChange={handleProductFormChange}
                    className="form-input w-full"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={closeProductModal}
                  className="btn-secondary"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Сохранить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;