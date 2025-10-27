import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { supabaseAdmin as supabase } from '../utils/supabaseClient';
import { toast } from 'react-toastify';

const AdminNews = () => {
  const { t } = useTranslation();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    image: '',
    category: '',
    date: new Date().toISOString().slice(0, 16)
  });

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('news')
        .select('id, title, excerpt, image, category, date')
        .order('date', { ascending: false });

      if (error) throw error;
      setNews(data || []);
    } catch (err) {
      console.error('Error fetching news:', err);
      setError(err.message);
      toast.error('Ошибка при загрузке новостей: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить эту новость?')) return;

    try {
      const { error } = await supabase
        .from('news')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast.success('Новость успешно удалена');
      fetchNews(); // Refresh the list
    } catch (err) {
      console.error('Error deleting news:', err);
      toast.error('Ошибка при удалении новости: ' + err.message);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || '',
      excerpt: item.excerpt || '',
      content: item.content || '',
      image: item.image || '',
      category: item.category || '',
      date: item.date ? item.date.slice(0, 16) : new Date().toISOString().slice(0, 16)
    });
    setShowForm(true);
  };

  const handleCreate = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      image: '',
      category: '',
      date: new Date().toISOString().slice(0, 16)
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.title.trim() || !formData.content.trim()) {
      toast.warn('Пожалуйста, заполните обязательные поля: заголовок и содержание');
      return;
    }

    try {
      let result;
      
      if (editingItem) {
        // Update existing news
        result = await supabase
          .from('news')
          .update({
            title: formData.title,
            excerpt: formData.excerpt,
            content: formData.content,
            image: formData.image,
            category: formData.category,
            date: formData.date
          })
          .eq('id', editingItem.id);
      } else {
        // Create new news
        result = await supabase
          .from('news')
          .insert([{
            title: formData.title,
            excerpt: formData.excerpt,
            content: formData.content,
            image: formData.image,
            category: formData.category,
            date: formData.date
          }]);
      }

      if (result.error) throw result.error;
      
      toast.success(editingItem ? 'Новость успешно обновлена' : 'Новость успешно создана');
      setShowForm(false);
      setEditingItem(null);
      fetchNews(); // Refresh the list
    } catch (err) {
      console.error('Error saving news:', err);
      toast.error('Ошибка при сохранении новости: ' + err.message);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0EA5E9]"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center">
          <p>Ошибка при загрузке новостей: {error}</p>
          <button 
            onClick={fetchNews}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Повторить попытку
          </button>
        </div>
      </div>
    );
  }

  if (showForm) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 font-heading">
          {editingItem ? 'Редактировать новость' : 'Добавить новость'}
        </h1>
        
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-water p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Заголовок *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                placeholder="Введите заголовок новости"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Категория</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                placeholder="Введите категорию"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Изображение (URL)</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Дата публикации</label>
              <input
                type="datetime-local"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
              />
            </div>
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 mb-2 font-medium">Краткое описание</label>
            <textarea
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
              placeholder="Введите краткое описание новости"
            ></textarea>
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 mb-2 font-medium">Содержание *</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="8"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
              placeholder="Введите полное содержание новости"
            ></textarea>
          </div>
          
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition-colors"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#0EA5E9] text-white rounded-xl hover:bg-[#0284c7] transition-colors"
            >
              {editingItem ? 'Обновить новость' : 'Добавить новость'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 font-heading">Управление новостями</h1>
        <button
          onClick={handleCreate}
          className="flex items-center px-4 py-2 bg-[#0EA5E9] text-white rounded-xl hover:bg-[#0284c7] transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          Добавить новость
        </button>
      </div>
      
      {news.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Новости отсутствуют</p>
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
                        onClick={() => handleEdit(item)}
                        className="text-[#0EA5E9] hover:text-[#0284c7] mr-4"
                        title="Редактировать"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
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
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminNews;