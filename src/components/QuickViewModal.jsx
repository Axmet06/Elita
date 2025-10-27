import React from 'react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { notify } from '../utils/notify.jsx';

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();

  if (!isOpen || !product) return null;

  // Fallback values for product properties with multilingual support
  const productName = product[`name_${i18n.language}`] || product.name_ru || product.name || 'Product';
  const productDescription = product[`description_${i18n.language}`] || product.description_ru || product.description || 'No description';
  const productImage = product.image || product.image_url || '/images/dishwashing-liquid-elita.png';
  const productPrice = product.price || 0;

  const handleAddToCart = () => {
    addToCart(product);
    notify.success(t('addedToCart'));
    // Animate cart icon
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
      cartIcon.classList.add('animate-bounce');
      setTimeout(() => cartIcon.classList.remove('animate-bounce'), 1000);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-water-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in animate-duration-300">
        <div className="p-6">
          {/* Header with close button */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-[#0F172A] font-heading">{productName}</h2>
            <button 
              onClick={onClose}
              className="text-[#64748B] hover:text-[#0F172A] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Product image */}
          <div className="mb-6">
            <img 
              src={productImage} 
              alt={productName} 
              className="w-full h-64 object-contain rounded-lg"
            />
          </div>

          {/* Product details */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-3xl font-bold text-[#0EA5E9]">{productPrice} {t('kg')}</span>
              <div className="flex items-center bg-[#E0F2FE] rounded-full px-3 py-1">
                <svg className="w-5 h-5 text-[#FDE047]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
                <span className="text-sm font-medium ml-1 text-[#0F172A]">4.8</span>
              </div>
            </div>

            <p className="text-[#64748B] mb-6">{productDescription}</p>
          </div>

          {/* Action buttons */}
          <div className="flex space-x-3">
            <button
              onClick={handleAddToCart}
              className="flex-1 py-3 bg-[#0EA5E9] text-white rounded-xl hover:bg-[#0284c7] transition-all font-medium shadow-water hover:shadow-water-lg transform hover:scale-105 active:scale-95 ripple"
            >
              {t('addToCart')}
            </button>
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-[#E0F2FE] text-[#0F172A] rounded-xl hover:bg-[#0EA5E9] hover:text-white transition-all font-medium"
            >
              {t('close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;