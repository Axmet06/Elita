import React from 'react';
import { useTranslation } from 'react-i18next';

const About = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="max-w-6xl mx-auto fade-in">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 font-heading text-center">
        {t('about')}
      </h1>
      
      <div className="card rounded-3xl p-8 mb-12 hover:shadow-xl transition-all duration-500">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 font-heading text-center">
          {t('shopName')}
        </h2>
        
        <div className="prose prose-lg max-w-none text-gray-600">
          <p className="mb-6 text-lg leading-relaxed">
            {i18n.language === 'ru' 
              ? "Elita Shop - это интернет-магазин, специализирующийся на продаже высококачественных мыломоющих и чистящих средств. Мы предлагаем только проверенные товары, которые безопасны для здоровья и эффективны в использовании."
              : "Elita Shop - сабын жана тазалоо средстволорун саткан интернет-дүкөн. Биз сизге денсоолук үчүн коопсуз жана тийиштүү продукцияларды гана сунуш кылабыз."}
          </p>
          
          <p className="mb-6 text-lg leading-relaxed">
            {i18n.language === 'ru' 
              ? "Наша миссия - сделать повседневную уборку и гигиену проще и приятнее. Мы тщательно отбираем каждый товар в нашем каталоге, чтобы вы могли быть уверены в его качестве."
              : "Биздин миссиябыз - күндөлүк тазалоо жана гигиенаны жеңилдетүү. Биз каталогубузда ар бир продукцияны тщательно тандайбыз, сиз анын сапатына ишене аласыз."}
          </p>
          
          <p className="text-lg leading-relaxed">
            {i18n.language === 'ru' 
              ? "Все наши товары сертифицированы и соответствуют международным стандартам качества. Мы заботимся о вашем здоровье и окружающей среде, поэтому предлагаем экологически чистые продукты."
              : "Биздин бүт продукцияларыбыз сертификацияланган жана эл аралык сапат стандарттарына ылайык келет. Сиздин денсоолук жана жашоо мейкиндигиңизге кам коробуз, ошондуктан экологиялык таза продукцияларды сунуш кылабыз."}
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="card rounded-3xl p-8 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 font-heading">
            {i18n.language === 'ru' ? "Наша миссия" : "Биздин миссиябыз"}
          </h2>
          
          <div className="flex items-start mb-6">
            <div className="flex-shrink-0 mt-1">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-bold mb-2">Качество</h3>
              <p className="text-gray-600">
                {i18n.language === 'ru' 
                  ? "Мы предлагаем только проверенные и сертифицированные товары высокого качества."
                  : "Биз жогорку сапаттагы жана сертификацияланган продукцияларды гана сунуш кылабыз."}
              </p>
            </div>
          </div>
          
          <div className="flex items-start mb-6">
            <div className="flex-shrink-0 mt-1">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-bold mb-2">Доступность</h3>
              <p className="text-gray-600">
                {i18n.language === 'ru' 
                  ? "Доступные цены для каждого клиента без ущерба для качества."
                  : "Ар бир клиент үчүн кол жетүүчү баалар, сапатка зиян келтирбейт."}
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 mt-1">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-bold mb-2">Экология</h3>
              <p className="text-gray-600">
                {i18n.language === 'ru' 
                  ? "Экологически чистые продукты для заботы о вашем здоровье и природе."
                  : "Денсоолук жана табият үчүн кам коруу үчүн экологиялык таза продукциялар."}
              </p>
            </div>
          </div>
        </div>
        
        <div className="card rounded-3xl p-8 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 font-heading">
            {i18n.language === 'ru' ? "Почему выбирают нас?" : "Эмнеге бизди тандайсыз?"}
          </h2>
          
          <ul className="space-y-4">
            <li className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="ml-3 text-gray-600">
                {i18n.language === 'ru' ? "Высокое качество продукции" : "Жогорку сапаттагы продукция"}
              </span>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="ml-3 text-gray-600">
                {i18n.language === 'ru' ? "Доступные цены" : "Кол жетүүчү баалар"}
              </span>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="ml-3 text-gray-600">
                {i18n.language === 'ru' ? "Быстрая доставка по городу" : "Шаар боюнча тез жеткирүү"}
              </span>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="ml-3 text-gray-600">
                {i18n.language === 'ru' ? "Гарантия на все товары" : "Бүт продукцияга кепилдик"}
              </span>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="ml-3 text-gray-600">
                {i18n.language === 'ru' ? "Профессиональная консультация" : "Кесиптик консультация"}
              </span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="card rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-500">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 font-heading">
          {i18n.language === 'ru' ? "Свяжитесь с нами" : "Биз менен байланышыңыз"}
        </h2>
        <p className="text-gray-600 mb-6">
          {i18n.language === 'ru' 
            ? "Если у вас есть вопросы или предложения, не стесняйтесь обращаться к нам." 
            : "Суроолоруңуз же сунуштарыңыз болсо, бизге кайрылыңыз."}
        </p>
        <a href="/contacts" className="btn-primary inline-block px-8 py-4 text-lg transform hover:scale-105 transition-transform">
          {i18n.language === 'ru' ? "Перейти к контактам" : "Байланыштарга өтүү"}
        </a>
      </div>
    </div>
  );
};

export default About;