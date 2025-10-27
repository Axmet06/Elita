import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../utils/supabaseClient';

const News = () => {
  const { t, i18n } = useTranslation();
  const [news, setNews] = useState([]);
  const [filteredNews, setFilteredNews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNews();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredNews(news);
    } else {
      setFilteredNews(news.filter((item) => item.category === selectedCategory));
    }
  }, [selectedCategory, news]);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('news')
        .select('id, title, image, category, date, excerpt') // ✅ Используем правильные названия полей
        .order('date', { ascending: false });

      if (error) throw error;
      if (!data) throw new Error('Нет данных');

      setNews(data);
      const uniqueCategories = ['all', ...new Set(data.map((item) => item.category).filter(Boolean))];
      setCategories(uniqueCategories);
    } catch (err) {
      console.error('Error fetching news:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(i18n.language === 'ru' ? 'ru-RU' : 'ky-KG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 font-heading">{t('news') || 'Новости'}</h1>
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0EA5E9]"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 font-heading">Новости</h1>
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

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 font-heading">Новости</h1>

      {/* Категории */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-xl transition-colors ${
              selectedCategory === category
                ? 'bg-[#0EA5E9] text-white'
                : 'bg-[#E0F2FE] text-[#0F172A] hover:bg-[#0EA5E9] hover:text-white'
            }`}
          >
            {category === 'all' ? 'Все категории' : category}
          </button>
        ))}
      </div>

      {/* Новости */}
      {filteredNews.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/4076/4076509.png" 
            alt="No news" 
            className="w-32 h-32 mb-6 animate-bounce"
          />
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Пока новостей нет 📰</h3>
          <p className="text-gray-600 mb-6 max-w-md">
            Следите за обновлениями — совсем скоро здесь появятся свежие статьи и новости компании.
          </p>
          <button
            onClick={fetchNews}
            className="flex items-center px-6 py-3 bg-[#0EA5E9] text-white hover:bg-[#0284c7] transition-all rounded-xl shadow-md"
          >
            Обновить страницу 🔄
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-water overflow-hidden hover:shadow-water-lg transition-all duration-300 transform hover:-translate-y-2 border border-[#E0F2FE]"
            >
              <Link to={`/news/${item.id}`} className="block">
                <div className="relative overflow-hidden h-48">
                  <img
                    src={item.image || 'https://via.placeholder.com/600x400.png?text=No+Image'}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://via.placeholder.com/600x400.png?text=No+Image';
                    }}
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-[#0EA5E9] bg-[#E0F2FE] px-2 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-sm text-gray-500">{formatDate(item.date)}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800 font-heading">{item.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {item.excerpt || 'Краткое описание недоступно'}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default News;