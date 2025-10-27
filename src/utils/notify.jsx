import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

// Custom toast content for cart addition
const CartToast = ({ product, t }) => {
  const navigate = useNavigate();
  
  const handleGoToCart = () => {
    toast.dismiss(); // Close the toast
    navigate('/cart');
  };
  
  return (
    <div className="flex items-center">
      <div className="flex-shrink-0 mr-3">
        <img 
          src={product.image || product.image_url || '/images/dishwashing-liquid-elita.png'} 
          alt={product.name_ru} 
          className="w-12 h-12 object-cover rounded"
        />
      </div>
      <div className="flex-grow">
        <p className="font-medium text-[#0F172A]">{t('addedToCart')}</p>
        <p className="text-sm text-[#64748B] truncate max-w-[150px]">
          {product.name_ru || product.name}
        </p>
      </div>
      <button 
        onClick={handleGoToCart}
        className="ml-3 bg-[#0EA5E9] text-white text-xs py-1 px-2 rounded hover:bg-[#0284c7] transition-colors"
      >
        {t('goToCart')}
      </button>
    </div>
  );
};

export const notify = {
  success: (message) => {
    toast.success(message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  },
  
  error: (message) => {
    toast.error(message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  },
  
  info: (message) => {
    toast.info(message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  },
  
  warning: (message) => {
    toast.warn(message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  },
  
  // Custom cart notification
  cart: (product, t) => {
    toast(
      <CartToast product={product} t={t} />,
      {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      }
    );
  }
};