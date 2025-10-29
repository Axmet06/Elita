import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import { notify } from "../utils/notify.jsx";
import QuickViewModal from "./QuickViewModal";

const ProductCard = ({ product }) => {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Fallback values for product properties with multilingual support
  const productName =
    product[`name_${i18n.language}`] ||
    product.name_ru ||
    product.name ||
    "Product";
  const productDescription =
    product[`description_${i18n.language}`] ||
    product.description_ru ||
    product.description ||
    "No description";
  const productImage =
    product.image ||
    product.image_url ||
    "/images/dishwashing-liquid-elita.png";
  const productPrice = product.price || 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    notify.cart(product, t);

    // Animate cart icon
    const cartIcon = document.querySelector(".cart-icon");
    if (cartIcon) {
      cartIcon.classList.add("animate-bounce");
      setTimeout(() => cartIcon.classList.remove("animate-bounce"), 1000);
    }

    // Create flying thumbnail animation
    const thumbnail = e.target.closest(".product-card").querySelector("img");
    if (thumbnail) {
      createFlyingThumbnail(thumbnail);
    }
  };

  const createFlyingThumbnail = (thumbnail) => {
    const thumbnailRect = thumbnail.getBoundingClientRect();
    const cartIcon = document.querySelector(".cart-icon");

    if (!cartIcon) return;

    const cartRect = cartIcon.getBoundingClientRect();

    // Create flying element
    const flyingImg = document.createElement("img");
    flyingImg.src = thumbnail.src;
    flyingImg.className = "fixed z-50 w-16 h-16 rounded-lg pointer-events-none";
    flyingImg.style.left = `${thumbnailRect.left}px`;
    flyingImg.style.top = `${thumbnailRect.top}px`;
    flyingImg.style.transition = "all 0.5s cubic-bezier(0.2, 0.8, 0.4, 1)";

    document.body.appendChild(flyingImg);

    // Animate to cart
    setTimeout(() => {
      flyingImg.style.left = `${cartRect.left}px`;
      flyingImg.style.top = `${cartRect.top}px`;
      flyingImg.style.transform = "scale(0.1)";
      flyingImg.style.opacity = "0";
    }, 10);

    // Remove element after animation
    setTimeout(() => {
      document.body.removeChild(flyingImg);
    }, 600);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsQuickViewOpen(true);
  };

  console.log(productImage);
  

  return (
    <>
      <div
        className="group relative bg-white rounded-2xl shadow-water overflow-hidden hover:shadow-water-lg transition-all duration-500 transform hover:-translate-y-2 border border-[#E0F2FE] product-card flex flex-col h-full min-h-[320px] sm:min-h-[400px] p-2 sm:p-6"
        onClick={() => setIsQuickViewOpen(true)}
      >
        {/* Sale badge */}
        <div className="absolute top-4 left-4 badge-new z-10">NEW</div>

        {/* Favorite button */}
        <button
          className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#FDE047] hover:text-[#0F172A] ripple"
          onClick={(e) => {
            e.stopPropagation();
            // Add to favorites functionality
          }}
        >
          <svg
            className="w-5 h-5 text-[#10B981]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            ></path>
          </svg>
        </button>

        {/* Quick view button
        <button 
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm text-[#0F172A] px-4 py-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#0EA5E9] hover:text-white ripple z-10"
          onClick={handleQuickView}
        >
          {t('quickView')}
        </button> */}

        {/* Product image with hover effect */}
        <div className="relative overflow-hidden h-[120px] sm:h-[160px] flex items-center justify-center bg-white">
          {productImage ? (
            <img
              src={
                productImage ||
                "https://kelkel.store/_next/image?url=%2Fimages%2Fproduct-default.png&w=1080&q=75"
              }
              alt={productName}
              className="object-contain max-h-[100px] sm:max-h-[140px] max-w-[90%] transition-transform duration-700 group-hover:scale-110"
              // onError={(e) => {
              //   e.target.onerror = null; // предотвращает бесконечный цикл
              //   e.target.src =
              //     "https://via.placeholder.com/300x300.png?text=No+Image";
              // }}
            />
          ) : (
            <div className="text-gray-500">No image</div>
          )}
          <div className="absolute inset-0  from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        <div className="p-2 sm:p-6 flex flex-col flex-grow">
          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] mb-2 font-heading group-hover:text-[#0EA5E9] transition-colors line-clamp-2">
            {productName}
          </h2>

          <p className="text-sm sm:text-[#64748B] mb-4 line-clamp-2 flex-grow">
            {productDescription}
          </p>

          <div className="flex justify-between items-center mb-4 mt-auto">
            <span className="text-xl sm:text-2xl font-bold text-[#0EA5E9]">
              {productPrice} {t("kg")}
            </span>
            <div className="flex items-center bg-[#E0F2FE] rounded-full px-2 sm:px-3 py-1">
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4 text-[#FDE047]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              <span className="text-xs sm:text-sm font-medium ml-1 text-[#0F172A]">
                4.8
              </span>
            </div>
          </div>

          <div className="flex justify-center space-x-2 flex-wrap gap-2">
            <Link
              to={`/product/${product.id}`}
              className="py-2 sm:py-3 flex justify-center items-center px-4 sm:px-6 bg-[#E0F2FE] text-[#0F172A] rounded-xl hover:bg-[#0EA5E9] hover:text-white transition-colors font-medium text-center text-sm sm:text-base ripple"
              onClick={(e) => e.stopPropagation()}
            >
              {t("viewDetails")}
            </Link>
            <button
              onClick={handleAddToCart}
              className="py-2 sm:py-3 px-4 sm:px-6 bg-[#0EA5E9] text-white rounded-xl hover:bg-[#0284c7] transition-all font-medium shadow-water hover:shadow-water-lg transform hover:scale-105 active:scale-95 ripple flex items-center justify-center text-sm sm:text-base"
              title={t("addToCart")}
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <QuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
};

export default ProductCard;