import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { productsApi } from '../api/products';
import seedProducts from '../../seed/products.json';
import { notify } from '../utils/notify';

const ProductDetail = () => {
  const { t, i18n } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const result = await productsApi.getProductById(id);
      
      if (result.success && result.product) {
        setProduct(result.product);
      } else {
        // Fallback to seed products if not found in Supabase
        const foundProduct = seedProducts.find(p => p.id === parseInt(id));
        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError(t('productNotFound'));
        }
      }
    } catch (err) {
      console.error('Error fetching product:', err);
      // Fallback to seed products in case of error
      const foundProduct = seedProducts.find(p => p.id === parseInt(id));
      if (foundProduct) {
        setProduct(foundProduct);
      } else {
        setError(t('productNotFound'));
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
        <p className="text-xl text-gray-600">{t('loading')}</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600">{error || t('productNotFound')}</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 btn-primary"
        >
          {t('backToHome')}
        </button>
      </div>
    );
  }

  // Additional safety check
  if (!product || typeof product !== 'object') {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600">{t('productNotFound')}</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 btn-primary"
        >
          {t('backToHome')}
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    notify.success(t('addedToCart'));
  };

  // Generate additional images for the product gallery
  const productImages = product.image_url 
    ? [
        product.image_url,
        product.image_url.replace('500', '501'),
        product.image_url.replace('500', '502')
      ]
    : [
        'https://images.unsplash.com/photo-1542281287-4dfd6d1f5d95?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1542281287-4dfd6d1f5d95?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=501&q=80',
        'https://images.unsplash.com/photo-1542281287-4dfd6d1f5d95?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=502&q=80'
      ];

  return (
    <div className="max-w-6xl mx-auto fade-in">
      <button 
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center text-primary-600 hover:text-primary-800 font-medium transform hover:scale-105 transition-transform"
      >
        ← {t('back')}
      </button>
      
      <div className="card rounded-3xl overflow-hidden">
        <div className="md:flex">
          {/* Product Images */}
          <div className="md:w-1/2">
            <div className="relative h-full">
              <img 
                src={productImages[selectedImage]} 
                alt={product[`name_${i18n.language}`] || product.name_ru || 'Product'} 
                className="w-full h-96 md:h-full object-cover transition-opacity duration-300"
              />
              <div className="absolute top-6 left-6 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                Хит продаж
              </div>
            </div>
            
            {/* Thumbnail Gallery */}
            <div className="flex p-4 space-x-4">
              {productImages.map((img, index) => (
                <div 
                  key={index}
                  className={`w-20 h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                    selectedImage === index ? 'border-primary-500' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img 
                    src={img} 
                    alt={`${product[`name_${i18n.language}`] || product.name_ru || 'Product'} ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          
          {/* Product Info */}
          <div className="md:w-1/2 p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4 font-heading">
              {product[`name_${i18n.language}`] || product.name_ru || 'Product'}
            </h1>
            
            <div className="flex items-center mb-4">
              <div className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
                <span className="text-sm font-medium ml-1">4.8 (128 отзывов)</span>
              </div>
              <span className="mx-2 text-gray-300">•</span>
              <span className="text-sm text-green-600 font-medium">В наличии</span>
            </div>
            
            <p className="text-gray-600 mb-6">
              {product[`description_${i18n.language}`] || product.description_ru || 'No description available'}
            </p>
            
            <div className="mb-8">
              <span className="text-4xl font-bold text-primary-600">
                {product.price || 'N/A'} {t('kg')}
              </span>
              {(product.price && product.price < 350) ? (
                <>
                  <span className="ml-4 text-xl text-gray-500 line-through">350 {t('kg')}</span>
                  <span className="ml-4 bg-red-100 text-red-800 text-sm font-bold px-2 py-1 rounded">
                    -{Math.round((350 - product.price) / 350 * 100)}%
                  </span>
                </>
              ) : null}
            </div>
            
            <div className="mb-8">
              <label className="block text-gray-700 font-medium mb-3">
                {t('quantity')}:
              </label>
              <div className="flex items-center">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-5 py-3 bg-gray-100 rounded-l-lg hover:bg-gray-200 transition-colors font-bold text-lg transform hover:scale-105"
                >
                  -
                </button>
                <span className="px-6 py-3 bg-gray-50 font-bold text-lg min-w-[60px] text-center">
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-5 py-3 bg-gray-100 rounded-r-lg hover:bg-gray-200 transition-colors font-bold text-lg transform hover:scale-105"
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all font-bold shadow-soft hover:shadow-soft-lg transform hover:-translate-y-0.5"
              >
                {t('addToCart')}
              </button>
              <button
                onClick={() => {
                  addToCart(product, quantity);
                  navigate('/cart');
                }}
                className="flex-1 py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl hover:from-accent-600 hover:to-accent-700 transition-all font-bold shadow-soft hover:shadow-soft-lg transform hover:-translate-y-0.5"
              >
                Купить сейчас
              </button>
            </div>
            
            {/* Product Features */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-bold text-lg mb-3">Особенности:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span>Экологически чистый состав</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span>Безопасен для детей и животных</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span>Концентрированная формула</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Product features */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            </svg>
          </div>
          <h3 className="font-bold text-lg mb-2">Гарантия качества</h3>
          <p className="text-gray-600 text-sm">Все товары сертифицированы и проверены</p>
        </div>
        
        <div className="card p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
          </div>
          <h3 className="font-bold text-lg mb-2">Быстрая доставка</h3>
          <p className="text-gray-600 text-sm">Доставка по городу в течение 1-2 дней</p>
        </div>
        
        <div className="card p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
          </div>
          <h3 className="font-bold text-lg mb-2">Возврат 14 дней</h3>
          <p className="text-gray-600 text-sm">Возврат товара в течение 14 дней</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;