import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';

const Header = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { cart } = useCart();
  const { user, signOut } = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setIsMenuOpen(false);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Handle search submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchFocused(false);
      setSearchQuery('');
    }
  };

  // Close menus when clicking outside
  const handleClickOutside = (e) => {
    if (isMenuOpen && !e.target.closest('.mobile-menu') && !e.target.closest('.menu-toggle')) {
      setIsMenuOpen(false);
    }
    if (isUserMenuOpen && !e.target.closest('.user-menu')) {
      setIsUserMenuOpen(false);
    }
  };

  // Add event listener for closing menus when clicking outside
  React.useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMenuOpen, isUserMenuOpen]);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-[#E0F2FE]' 
        : 'bg-white shadow-water border-b border-[#E0F2FE]'
    }`}>
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between transition-all duration-300 ${
          isScrolled ? 'h-14' : 'h-16'
        }`}>
          {/* Logo and Search */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold font-heading text-[#0EA5E9] hover:text-[#0284c7] transition-colors">
                {t('shopName')}
              </Link>
            </div>
            
            {/* Search Bar - Desktop */}
            <div className="hidden lg:flex items-center">
              <form 
                onSubmit={handleSearch} 
                className={`flex items-center bg-[#E0F2FE] rounded-lg transition-all duration-300 ${
                  isSearchFocused ? 'w-64' : 'w-40'
                }`}
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder') || "Поиск..."}
                  className="bg-transparent border-none focus:outline-none text-sm w-full px-3 py-2"
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                />
                <button 
                  type="submit" 
                  className="text-[#0F172A] hover:text-[#0EA5E9] px-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </form>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <Link 
              to="/products" 
              className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
            >
              {t('products')}
            </Link>
            <Link 
              to="/about" 
              className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
            >
              {t('about')}
            </Link>
            <Link 
              to="/reviews" 
              className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
            >
              {t('reviews')}
            </Link>
            <Link 
              to="/news" 
              className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
            >
              Новости
            </Link>
            <Link 
              to="/contacts" 
              className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
            >
              {t('contacts')}
            </Link>
            {user ? (
              <>
                {user.email === 'admin@example.com' && (
                  <Link 
                    to="/admin" 
                    className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
                  >
                    {t('admin')}
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
                >
                  {t('login')}
                </Link>
                <Link 
                  to="/register" 
                  className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
                >
                  {t('register')}
                </Link>
              </>
            )}
          </nav>

          {/* Right side controls */}
          <div className="flex items-center space-x-3">
            {/* Language selector - Desktop */}
            <div className="hidden md:flex items-center space-x-1 bg-[#E0F2FE] rounded-lg p-1">
              <button 
                onClick={() => changeLanguage('ru')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                  i18n.language === 'ru' 
                    ? 'bg-white text-[#0EA5E9] shadow-sm' 
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                RU
              </button>
              <button 
                onClick={() => changeLanguage('ky')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                  i18n.language === 'ky' 
                    ? 'bg-white text-[#0EA5E9] shadow-sm' 
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                KG
              </button>
            </div>

            {/* Cart */}
            <Link 
              to="/cart" 
              className="relative p-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all group cart-icon"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FDE047] text-[#0F172A] rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold animate-scale-in">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            {/* User menu */}
            {user ? (
              <div className="relative user-menu">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all"
                >
                  <div className="bg-[#E0F2FE] border-2 border-dashed rounded-xl w-8 h-8" />
                  <span className="hidden md:inline text-sm font-medium">
                    {user.user_metadata?.name || user.email}
                  </span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* User dropdown menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-water py-2 border border-[#E0F2FE] z-50">
                    <Link 
                      to="/profile" 
                      className="block px-4 py-2 text-sm text-[#0F172A] hover:bg-[#E0F2FE]"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      {t('profile')}
                    </Link>
                    {user.email === 'admin@example.com' && (
                      <Link 
                        to="/admin" 
                        className="block px-4 py-2 text-sm text-[#0F172A] hover:bg-[#E0F2FE]"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        {t('admin')}
                      </Link>
                    )}
                    <button 
                      onClick={handleSignOut}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      {t('logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden lg:flex items-center space-x-2">
                <Link 
                  to="/login" 
                  className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
                >
                  {t('login')}
                </Link>
                <Link 
                  to="/register" 
                  className="px-4 py-2 bg-[#0EA5E9] text-white rounded-lg hover:bg-[#0284c7] transition-all font-medium"
                >
                  {t('register')}
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all menu-toggle"
            >
              {isMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mobile-menu pb-4 animate-fadeIn">
            {/* Search - Mobile */}
            <div className="px-4 py-3 border-b border-[#E0F2FE]">
              <form onSubmit={handleSearch} className="flex items-center bg-[#E0F2FE] rounded-lg px-3 py-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder') || "Поиск..."}
                  className="bg-transparent border-none focus:outline-none text-sm flex-grow"
                />
                <button type="submit" className="text-[#0F172A] hover:text-[#0EA5E9] ml-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </form>
            </div>
            
            <nav className="flex flex-col space-y-1 pt-2">
              <Link 
                to="/" 
                className="px-4 py-3 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link 
                to="/products" 
                className="px-4 py-3 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('products')}
              </Link>
              <Link 
                to="/about" 
                className="px-4 py-3 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('about')}
              </Link>
              <Link 
                to="/reviews" 
                className="px-4 py-3 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('reviews')}
              </Link>
              <Link 
                to="/news" 
                className="px-4 py-3 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Новости
              </Link>
              <Link 
                to="/contacts" 
                className="px-4 py-3 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('contacts')}
              </Link>
              
              {/* Language selector - Mobile */}
              <div className="px-4 py-3 border-t border-[#E0F2FE] mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#64748B]">{t('language')}</span>
                  <div className="flex space-x-1 bg-[#E0F2FE] rounded-lg p-1">
                    <button 
                      onClick={() => changeLanguage('ru')}
                      className={`px-3 py-1 rounded-md text-sm font-medium ${
                        i18n.language === 'ru' 
                          ? 'bg-white text-[#0EA5E9] shadow-sm' 
                          : 'text-[#64748B]'
                      }`}
                    >
                      RU
                    </button>
                    <button 
                      onClick={() => changeLanguage('ky')}
                      className={`px-3 py-1 rounded-md text-sm font-medium ${
                        i18n.language === 'ky' 
                          ? 'bg-white text-[#0EA5E9] shadow-sm' 
                          : 'text-[#64748B]'
                      }`}
                    >
                      KG
                    </button>
                  </div>
                </div>
              </div>
              
              {/* User actions - Mobile */}
              {user ? (
                <div className="px-4 py-3 border-t border-[#E0F2FE]">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="bg-[#E0F2FE] border-2 border-dashed rounded-xl w-10 h-10" />
                    <div>
                      <p className="text-sm font-medium text-[#0F172A]">
                        {user.user_metadata?.name || user.email}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <Link 
                      to="/profile" 
                      className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {t('profile')}
                    </Link>
                    {user.email === 'admin@example.com' && (
                      <Link 
                        to="/admin" 
                        className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium text-center"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {t('admin')}
                      </Link>
                    )}
                    <button 
                      onClick={handleSignOut}
                      className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all font-medium"
                    >
                      {t('logout')}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="px-4 py-3 border-t border-[#E0F2FE] flex flex-col space-y-2">
                  <Link 
                    to="/login" 
                    className="px-4 py-2 rounded-lg text-[#0F172A] hover:text-[#0EA5E9] hover:bg-[#E0F2FE] transition-all font-medium text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('login')}
                  </Link>
                  <Link 
                    to="/register" 
                    className="px-4 py-2 bg-[#0EA5E9] text-white rounded-lg hover:bg-[#0284c7] transition-all font-medium text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('register')}
                  </Link>
                </div>
              )}
              
              {/* Development link - remove in production */}
              {import.meta.env.DEV && (
                <Link 
                  to="/test-twilio" 
                  className="px-4 py-3 rounded-lg text-yellow-600 hover:bg-yellow-50 transition-all font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Test Twilio
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;