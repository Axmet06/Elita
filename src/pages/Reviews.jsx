import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useTranslation } from 'react-i18next';
import { supabase } from '../utils/supabaseClient';

const Reviews = () => {
  const { t } = useTranslation();
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    fetchReviews();
  }, []);

  // 📥 Получение отзывов из Supabase
  const fetchReviews = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      // 🧩 Локальные отзывы на случай ошибки
      setReviews([
        { id: 1, name: 'Айгуль Т.', rating: 5, text: 'Отличное средство для кухни! Всё отмывает с первого раза.', created_at: new Date().toISOString() },
        { id: 2, name: 'Марат Ж.', rating: 5, text: 'Порошок эффективный, запах приятный. Рекомендую!', created_at: new Date().toISOString() },
        { id: 3, name: 'Алия С.', rating: 4, text: 'Быстрая доставка и хорошие товары.', created_at: new Date().toISOString() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ✍️ Отправка нового отзыва
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    setSubmitting(true);
    try {
      const { error } = await supabase
        .from('reviews')
        .insert([{ name, text, rating }]);

      if (error) {
        console.error('Error submitting review:', error);
        alert('Ошибка при отправке отзыва. Проверьте настройки доступа в Supabase.');
      } else {
        setName('');
        setText('');
        setRating(5);
        fetchReviews(); // 🔄 Обновляем список
      }
    } catch (err) {
      console.error('Error submitting review:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating) => '⭐'.repeat(rating) + '☆'.repeat(5 - rating);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-5xl mx-auto text-center mb-12" data-aos="fade-down">
        <h1 className="text-4xl font-bold text-primary-700 mb-2">
          {t('reviewsTitle', 'Отзывы покупателей')}
        </h1>
        <p className="text-gray-600">{t('reviewsSubtitle', 'Мы ценим ваше мнение!')}</p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
          <p className="text-xl text-gray-600">{t('loading', 'Загрузка...')}</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {reviews.length > 0 ? (
              reviews.map((r) => (
                <div
                  key={r.id}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
                  data-aos="fade-up"
                >
                  <p className="text-gray-700 italic mb-4">“{r.text}”</p>
                  <p className="text-yellow-500 mb-2 text-xl">{renderStars(r.rating)}</p>
                  <p className="font-semibold text-primary-700">{r.name}</p>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-xl text-gray-600">{t('noReviewsYet', 'Пока нет отзывов. Будьте первым!')}</p>
              </div>
            )}
          </div>

          {/* ✉️ Форма для нового отзыва */}
          <form
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-lg"
            data-aos="fade-up"
          >
            <h2 className="text-2xl font-bold text-primary-700 mb-6">
              {t('addReview', 'Оставить отзыв')}
            </h2>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('yourName', 'Ваше имя')}
              className="w-full mb-4 p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
              required
            />

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t('yourReview', 'Ваш отзыв')}
              className="w-full mb-4 p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
              rows="4"
              required
            />

            <div className="mb-6">
              <label className="block text-gray-700 mb-2">
                {t('rating', 'Оценка')}:
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
              >
                {[5, 4, 3, 2, 1].map((num) => (
                  <option key={num} value={num}>
                    {'⭐'.repeat(num)} ({num})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-3 text-lg font-medium rounded-lg hover:scale-105 transition-transform ${
                submitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary-600 text-white'
              }`}
            >
              {submitting
                ? t('sending', 'Отправка...')
                : t('sendReview', 'Отправить отзыв')}
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default Reviews;
