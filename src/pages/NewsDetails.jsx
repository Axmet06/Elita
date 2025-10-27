import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../utils/supabaseClient';

const NewsDetails = () => {
  const { t, i18n } = useTranslation();
  const { id } = useParams();
  const [newsItem, setNewsItem] = useState(null);
  const [relatedNews, setRelatedNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNewsItem();
  }, [id]);

  const fetchNewsItem = async () => {
    try {
      setLoading(true);

      const { data: newsData, error: newsError } = await supabase
        .from('news')
        .select('id, title, content, image, category, date')
        .eq('id', id)
        .single();

      if (newsError) throw newsError;
      if (!newsData) throw new Error('Новость не найдена');

      setNewsItem(newsData);

      const { data: relatedData, error: relatedError } = await supabase
        .from('news')
        .select('id, title, excerpt, image, category, date')
        .eq('category', newsData.category)
        .neq('id', id)
        .order('date', { ascending: false })
        .limit(3);

      if (relatedError) throw relatedError;
      setRelatedNews(relatedData || []);
    } catch (err) {
      console.error('Error fetching news item:', err);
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

  if (loading)
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0EA5E9]"></div>
      </div>
    );

  if (error)
    return (
      <div className="text-center py-20">
        <p className="text-red-600">Ошибка: {error}</p>
        <button
          onClick={fetchNewsItem}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          Повторить попытку
        </button>
      </div>
    );

  if (!newsItem)
    return (
      <div className="text-center py-20">
        <p className="text-gray-600">Новость не найдена</p>
        <Link
          to="/news"
          className="mt-4 inline-block bg-[#0EA5E9] text-white px-4 py-2 rounded-lg hover:bg-[#0284c7] transition-colors"
        >
          Вернуться к новостям
        </Link>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/news" className="inline-flex items-center text-[#0EA5E9] hover:text-[#0284c7] transition-colors">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Назад к новостям
        </Link>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-water overflow-hidden mb-12"
      >
        <div className="relative h-96 overflow-hidden">
          <img
            src={newsItem.image || 'https://via.placeholder.com/600x400.png?text=No+Image'}
            alt={newsItem.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://via.placeholder.com/600x400.png?text=No+Image';
            }}
          />
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="text-sm font-medium text-[#0EA5E9] bg-[#E0F2FE] px-3 py-1 rounded-full">
              {newsItem.category}
            </span>
            <span className="text-gray-500">{formatDate(newsItem.date)}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 font-heading">{newsItem.title}</h1>

          <div
            className="prose max-w-none text-gray-800 font-content"
            dangerouslySetInnerHTML={{
              __html: newsItem.content || '',
            }}
          />
        </div>
      </motion.article>

      {relatedNews.length > 0 && (
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl font-bold mb-6 text-gray-800 font-heading">Похожие новости</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="bg-white rounded-2xl shadow-water overflow-hidden hover:shadow-water-lg transition-all duration-300 transform hover:-translate-y-2 border border-[#E0F2FE]"
              >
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
                  <h3 className="text-lg font-bold mb-2 text-gray-800 font-heading">{item.title}</h3>
                  <p className="text-gray-600 line-clamp-3">{item.excerpt || 'Без краткого описания'}</p>
                </div>
              </Link>
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default NewsDetails;
