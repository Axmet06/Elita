import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SkeletonLoading from '../components/SkeletonLoading';
import News from '../components/News';
import { productsApi } from '../api/products';
import seedProducts from '../../seed/products.json';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Home = () => {
  const { t, i18n } = useTranslation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Sample carousel images - in a real app, these would come from your CMS or API
  const carouselImages = [
    {
      id: 1,
      image: "/images/dishwashing-liquid-elita.png",
      title: "Средство для мытья посуды Elita",
      description: "Экологически чистое средство для мытья посуды с лимонным ароматом"
    },
    {
      id: 2,
      image: "/images/liquid-soap-elita.png",
      title: "Жидкое мыло Elita",
      description: "Натуральное жидкое мыло с экстрактом алоэ вера для чувствительной кожи"
    },
    {
      id: 3,
      image: "/images/washing-powder-elita.png",
      title: "Порошок для стирки Elita",
      description: "Гипоаллергенный порошок для стирки деликатных тканей без фосфатов"
    }
  ];

  useEffect(() => {
    fetchProducts();
    
    // Initialize AOS
    AOS.init({
      duration: 1000,
      once: true
    });
    
    // Auto slide carousel
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === carouselImages.length - 1 ? 0 : prev + 1));
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null); // Clear previous errors
      const result = await productsApi.getProducts();
      
      if (result.success && result.products && result.products.length > 0) {
        setProducts(result.products);
      } else {
        // Fallback to seed products if no products in Supabase
        setProducts(seedProducts);
        if (result.networkError) {
          setError(t('networkError'));
        } else if (!result.success) {
          setError(result.error);
        }
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      // Fallback to seed products in case of error
      setProducts(seedProducts);
      setError(t('networkError'));
    } finally {
      setTimeout(() => setLoading(false), 500); // Small delay for better UX
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === carouselImages.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? carouselImages.length - 1 : prev - 1));
  };

  if (loading) {
    return (
      <div className="fade-in">
        {/* Hero Section with Water Theme */}
        <div className="hero-section rounded-3xl p-8 mb-12 text-[#0F172A] overflow-hidden relative" data-aos="fade-up">
          {/* Animated bubbles */}`
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          
          {/* Wave effect at bottom */}
          <div className="wave"></div>
          <div className="wave"></div>
          
          <div className="relative max-w-3xl mx-auto text-center z-10">
            <div className="h-16 bg-[#E0F2FE] rounded mb-6 animate-pulse"></div>
            <div className="h-6 bg-[#E0F2FE] rounded mb-2 animate-pulse w-3/4 mx-auto"></div>
            <div className="h-6 bg-[#E0F2FE] rounded mb-8 animate-pulse w-1/2 mx-auto"></div>
            <div className="h-12 bg-[#0EA5E9] rounded-full w-48 mx-auto animate-pulse"></div>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="mb-12 rounded-3xl overflow-hidden shadow-water h-96 bg-[#E0F2FE] animate-pulse"></div>

        {/* Products Section */}
        <div className="mb-12" data-aos="fade-up">
          <div className="h-10 bg-[#E0F2FE] rounded mb-4 animate-pulse w-1/3"></div>
          <div className="h-6 bg-[#E0F2FE] rounded mb-12 animate-pulse w-1/2"></div>
          
          <SkeletonLoading />
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-3xl p-8 shadow-water mb-12" data-aos="fade-up">
          <div className="h-10 bg-[#E0F2FE] rounded mb-12 animate-pulse w-1/3 mx-auto"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="text-center p-6 bg-[#E0F2FE] rounded-2xl shadow-water animate-pulse">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E0F2FE]"></div>
                <div className="h-6 bg-white rounded mb-2"></div>
                <div className="h-4 bg-white rounded w-3/4 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Отзывы покупателей Section */}
        <div id="reviews" className="bg-white rounded-3xl p-8 shadow-water mb-12" data-aos="fade-up">
          <div className="h-10 bg-[#E0F2FE] rounded mb-8 animate-pulse w-1/3 mx-auto"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="p-6 bg-[#E0F2FE] rounded-2xl shadow-water animate-pulse">
                <div className="h-4 bg-white rounded mb-2"></div>
                <div className="h-4 bg-white rounded mb-2 w-3/4"></div>
                <div className="h-4 bg-white rounded mb-4 w-1/2"></div>
                <div className="h-4 bg-white rounded w-1/3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {/* Hero Section with Water Theme - Full Width */}
      <div className="hero-section p-4 mb-12 text-[#0F172A] overflow-hidden relative -mx-4" data-aos="fade-up">
        {/* Animated bubbles */}
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        
        {/* Wave effect at bottom */}
        <div className="wave"></div>
        <div className="wave"></div>
        
        <div className="relative max-w-3xl mx-auto text-center z-10">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 animate-fadeIn text-[#0F172A]">
            {t('welcome')}
          </h1>
          <p className="text-xl mb-8 opacity-90 animate-fadeIn animate-delay-100 text-[#64748B]">
            {t('description')}
          </p>
          {/* <div className="animate-fadeIn animate-delay-200">
            <button className="btn-primary px-8 py-4 text-lg transform hover:scale-105 transition-transform ripple">
              {t('products')}
            </button>
          </div> */}
        </div>
      </div>

      {/* Carousel Section */}
      <div className="mb-12 rounded-3xl overflow-hidden shadow-water relative h-96">
        <div className="relative h-full">
          {carouselImages.map((slide, index) => (
            <div 
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30"></div>
              <img 
                src={slide.image} 
                alt={slide.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/1200x400.png?text=Elita+Product";
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-center text-white">
                <div className="max-w-2xl px-4">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">{slide.title}</h2>
                  <p className="text-xl mb-6">{slide.description}</p>
                  <Link to="/products" className="btn-primary px-6 py-3 text-lg">
                    {t('Перейти в каталог')}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 backdrop-blur-sm rounded-full p-2 transition-all"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 backdrop-blur-sm rounded-full p-2 transition-all"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>
        
        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-8 p-6 bg-[#FDE047] border-l-4 border-[#0F172A] rounded-r-xl animate-fadeIn">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-[#0F172A]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-[#0F172A]">
                <span className="font-medium">{error}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Products Section */}
      <div className="mb-12" data-aos="fade-up">
        <h2 className="section-title animate-fadeIn">{t('products')}</h2>
        <p className="section-subtitle animate-fadeIn animate-delay-100">
          {t('description')}
        </p>
        
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 animate-fadeIn animate-delay-200">
          {products.slice(0, 10).map((product, index) => (
            <div key={product.id} className="animate-fadeInUp">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        {products.length > 10 && (
          <div className="text-center mt-8">
            <Link 
              to="/products" 
              className="inline-block btn-primary px-6 py-3"
            >
              {t('Перейти в каталог')}
            </Link>
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="bg-white rounded-3xl p-8 shadow-water mb-12" data-aos="fade-up">
        <h2 className="section-title mb-12">Почему выбирают нас</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-[#E0F2FE] rounded-2xl shadow-water hover:shadow-water-lg transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E0F2FE]">
              <svg className="w-8 h-8 text-[#0EA5E9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0F172A]">Качественные продукты</h3>
            <p className="text-[#64748B]">Только проверенные и сертифицированные средства для вашего дома</p>
          </div>
          <div className="text-center p-6 bg-[#E0F2FE] rounded-2xl shadow-water hover:shadow-water-lg transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E0F2FE]">
              <svg className="w-8 h-8 text-[#0EA5E9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0F172A]">Доступные цены</h3>
            <p className="text-[#64748B]">Выгодные цены и регулярные скидки для наших клиентов</p>
          </div>
          <div className="text-center p-6 bg-[#E0F2FE] rounded-2xl shadow-water hover:shadow-water-lg transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E0F2FE]">
              <svg className="w-8 h-8 text-[#0EA5E9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0F172A]">Быстрая доставка</h3>
            <p className="text-[#64748B]">Оперативная доставка по всему городу в удобное для вас время</p>
          </div>
        </div>
      </div>

      {/* Отзывы покупателей Section */}
      <div id="reviews" className="bg-white rounded-3xl p-8 shadow-water mb-12" data-aos="fade-up">
        <h2 className="section-title mb-8 text-center">Отзывы покупателей</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-[#E0F2FE] rounded-2xl shadow-water animate-fadeInUp">
            <p className="text-[#0F172A] italic mb-4">“Отличное средство для кухни! Всё отмывает с первого раза.”</p>
            <p className="font-semibold text-[#0F172A]">⭐⭐⭐⭐⭐ — Айгуль Т.</p>
          </div>
          <div className="p-6 bg-[#E0F2FE] rounded-2xl shadow-water animate-fadeInUp">
            <p className="text-[#0F172A] italic mb-4">“Порошок очень эффективный, запах приятный. Рекомендую!”</p>
            <p className="font-semibold text-[#0F172A]">⭐⭐⭐⭐⭐ — Марат Ж.</p>
          </div>
          <div className="p-6 bg-[#E0F2FE] rounded-2xl shadow-water animate-fadeInUp">
            <p className="text-[#0F172A] italic mb-4">“Быстрая доставка и качественные товары. Спасибо Elita!”</p>
            <p className="font-semibold text-[#0F172A]">⭐⭐⭐⭐⭐ — Алия С.</p>
          </div>
        </div>
      </div>

      {/* News Section */}
      <News />

      {/* Contacts Section */}
      <div className="bg-white rounded-3xl p-8 shadow-water mb-12" data-aos="fade-up">
        <h2 className="section-title mb-8 text-center">{t('contacts')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-[#E0F2FE] rounded-2xl shadow-water hover:shadow-water-lg transition-all duration-300">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E0F2FE]">
              <svg className="w-8 h-8 text-[#0EA5E9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0F172A]">{i18n.language === 'ru' ? "Телефон" : "Телефон"}</h3>
            <p className="text-[#0F172A] font-medium">+996 999 96 19 24</p>
            <p className="text-[#64748B] text-sm">
              {i18n.language === 'ru' ? "Пн-Пт: 9:00 - 18:00" : "Дүй-Жума: 9:00 - 18:00"}
            </p>
          </div>
          
          <div className="text-center p-6 bg-[#E0F2FE] rounded-2xl shadow-water hover:shadow-water-lg transition-all duration-300">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E0F2FE]">
              <svg className="w-8 h-8 text-[#0EA5E9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0F172A]">Email</h3>
            <p className="text-[#0F172A] font-medium">info@elita-shop.kg</p>
            <p className="text-[#64748B] text-sm">
              {i18n.language === 'ru' ? "Ответим в течение 24 часов" : "24 саат ичинде жооп берем"}
            </p>
          </div>
          
          <div className="text-center p-6 bg-[#E0F2FE] rounded-2xl shadow-water hover:shadow-water-lg transition-all duration-300">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E0F2FE]">
              <svg className="w-8 h-8 text-[#0EA5E9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0F172A]">{i18n.language === 'ru' ? "Адрес" : "Дареги"}</h3>
            <p className="text-[#0F172A] font-medium">
              {i18n.language === 'ru' 
                ? "г. Бишкек, ул. Токтогула 123, офис 45" 
                : "Бишкек шаары, Токтогул көчөсү 123, 45-офис"}
            </p>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <Link 
            to="/contacts" 
            className="inline-block btn-primary px-6 py-3"
          >
            {i18n.language === 'ru' ? "Посмотреть все контакты" : "Бүтүк байланыштарды көрүү"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;