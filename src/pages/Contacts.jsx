import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Contacts = () => {
  const { t, i18n } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    alert(i18n.language === 'ru' ? 'Спасибо за ваше сообщение!' : 'Билдирүүңүз үчүн рахмат!');
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 fade-in-up">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 font-heading text-center">
        {t('contacts')}
      </h1>

      {/* Контакты + Форма */}
      <div className="flex flex-col lg:flex-row items-start justify-between gap-6 mb-10">
        {/* Наши контакты */}
        <div className="flex-1 bg-white rounded-3xl p-8 shadow-water hover:shadow-water-lg transition-all duration-500 transform hover:-translate-y-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 font-heading text-center lg:text-left">
            {i18n.language === 'ru' ? "Наши контакты" : "Биздин байланыштар"}
          </h2>

          <div className="space-y-5">
            {[
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                ),
                title: i18n.language === 'ru' ? "Телефон" : "Телефон",
                line1: "+996 999 96 19 24",
                line2: i18n.language === 'ru'
                  ? "Пн-Пт: 9:00 - 18:00"
                  : "Дүй-Жума: 9:00 - 18:00"
              },
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                ),
                title: "Email",
                line1: "info@elita-shop.kg",
                line2: i18n.language === 'ru'
                  ? "Ответим в течение 24 часов"
                  : "24 саат ичинде жооп беребиз"
              },
              {
                icon: (
                  <>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </>
                ),
                title: i18n.language === 'ru' ? "Адрес" : "Дареги",
                line1:
                  i18n.language === 'ru'
                    ? "г. Бишкек, ул. Токтогула 123, офис 45"
                    : "Бишкек шаары, Токтогул көчөсү 123, 45-офис"
              },
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                ),
                title: i18n.language === 'ru' ? "Режим работы" : "Иштөө убактысы",
                line1:
                  i18n.language === 'ru'
                    ? "Пн-Пт: 9:00 - 18:00, Сб-Вс: 10:00 - 16:00"
                    : "Дүй-Жума: 9:00 - 18:00, Ишм-Жек: 10:00 - 16:00"
              }
            ].map((item, index) => (
              <div key={index} className="flex items-start p-4 rounded-2xl bg-[#F8FCFF] hover:bg-[#E0F2FE] transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 bg-[#0EA5E9] rounded-full flex items-center justify-center mr-4">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {item.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-[#0F172A]">{item.title}</h3>
                  <p className="text-gray-700 font-medium">{item.line1}</p>
                  {item.line2 && (
                    <p className="text-gray-600 text-sm mt-1">{item.line2}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Обратная связь */}
        <div className="flex-1 bg-white rounded-3xl p-8 shadow-water hover:shadow-water-lg transition-all duration-500 transform hover:-translate-y-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 font-heading text-center lg:text-center">
            {i18n.language === 'ru' ? "Обратная связь" : "Кайтарым байланыш"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-start p-4 rounded-2xl bg-[#F8FCFF] hover:bg-[#E0F2FE] transition-all duration-300">
              <div className="flex-shrink-0 w-12 h-12 bg-[#0EA5E9] rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="flex-1">
                <label className="form-label text-xs mb-1 block text-[#0F172A] font-bold" htmlFor="name">
                  {t('name')}
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input py-2 px-3 text-sm w-full rounded-lg border border-gray-300 focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9]"
                  placeholder={i18n.language === 'ru' ? "Ваше имя" : "Сиздин атыңыз"}
                  required
                />
              </div>
            </div>

            <div className="flex items-start p-4 rounded-2xl bg-[#F8FCFF] hover:bg-[#E0F2FE] transition-all duration-300">
              <div className="flex-shrink-0 w-12 h-12 bg-[#0EA5E9] rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <label className="form-label text-xs mb-1 block text-[#0F172A] font-bold" htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input py-2 px-3 text-sm w-full rounded-lg border border-gray-300 focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9]"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div className="flex items-start p-4 rounded-2xl bg-[#F8FCFF] hover:bg-[#E0F2FE] transition-all duration-300">
              <div className="flex-shrink-0 w-12 h-12 bg-[#0EA5E9] rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div className="flex-1">
                <label className="form-label text-xs mb-1 block text-[#0F172A] font-bold" htmlFor="message">
                  {i18n.language === 'ru' ? "Сообщение" : "Билдирүү"}
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  className="form-input py-2 px-3 text-sm w-full rounded-lg border border-gray-300 focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9]"
                  placeholder={i18n.language === 'ru' ? "Ваше сообщение..." : "Сиздин билдирүүңүз..."}
                  required
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-bold rounded-2xl transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg"
            >
              {i18n.language === 'ru' ? "Отправить" : "Жөнөтүү"}
            </button>
          </form>
        </div>
      </div>

      {/* Карта */}
      <div className="bg-white rounded-3xl p-6 shadow-water hover:shadow-water-lg transition-all duration-500 mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 font-heading text-center">
          {i18n.language === 'ru' ? "Как нас найти" : "Бизди кантип табууга болот"}
        </h2>
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2381.740487500491!2d74.5845548157969!3d42.87481611195559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389eb798d1b3e46f%3A0x7e3a1b0a3a3a3a0!2sBishkek!5e0!3m2!1sen!2skg!4v1617181234567!5m2!1sen!2skg"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Location Map"
          ></iframe>
        </div>
      </div>

      {/* Additional Information Section */}
      <div className="bg-gradient-to-r from-[#E0F2FE] to-[#F8FCFF] rounded-3xl p-8 shadow-water mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all">
            <div className="w-16 h-16 bg-[#0EA5E9] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {i18n.language === 'ru' ? "Быстрая доставка" : "Тез жеткирүү"}
            </h3>
            <p className="text-gray-600">
              {i18n.language === 'ru' 
                ? "Доставка по всему Кыргызстану в течение 1-3 дней" 
                : "Кыргызстан боюнча 1-3 күндүн ичинде жеткирүү"}
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all">
            <div className="w-16 h-16 bg-[#10B981] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {i18n.language === 'ru' ? "Гарантия качества" : "Сапаттын кепилдиги"}
            </h3>
            <p className="text-gray-600">
              {i18n.language === 'ru' 
                ? "Все товары сертифицированы и проверены на качество" 
                : "Бардык товарлар сертификатталган жана сапатка текшерилген"}
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all">
            <div className="w-16 h-16 bg-[#FDE047] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#0F172A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {i18n.language === 'ru' ? "Поддержка 24/7" : "24/7 колдоо"}
            </h3>
            <p className="text-gray-600">
              {i18n.language === 'ru' 
                ? "Наши специалисты всегда готовы помочь вам" 
                : "Биздин адистер сизге дайым жардам берүүгө даяр"}
            </p>
          </div>
        </div>
      </div>

      {/* Social Media Section */}
      <div className="bg-white rounded-3xl p-8 shadow-water text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 font-heading">
          {i18n.language === 'ru' ? "Следите за нами в соцсетях" : "Бизди социалдык тармактарда көрүңүз"}
        </h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          {i18n.language === 'ru' 
            ? "Подписывайтесь на наши социальные сети, чтобы быть в курсе новостей, акций и специальных предложений." 
            : "Жаңылыктар, акциялар жана өзгөчө сунуштар жөнүндө билдирүү алуу үчүн биздин социалдык тармактарга жазылыңыз."}
        </p>
        <div className="flex justify-center space-x-6">
          {[
            { name: "Facebook", color: "bg-blue-600", icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
            { name: "Instagram", color: "bg-gradient-to-r from-purple-500 to-pink-500", icon: "M12 16a4 4 0 100-8 4 4 0 000 8zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9v1.5a7 7 0 117-7z" },
            { name: "Telegram", color: "bg-blue-400", icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.72 2.87-1.66 3.71-.73.65-1.72 1.43-2.98 1.43-.28 0-.5-.22-.5-.5 0-.13.05-.25.13-.34.38-.43.62-.98.62-1.56 0-.28-.22-.5-.5-.5-.85 0-1.5.65-1.5 1.5 0 .41.17.78.44 1.03.3.27.49.65.54 1.06.07.57-.27 1.06-.77 1.34-.35.2-.76.32-1.2.32-1.38 0-2.5-1.12-2.5-2.5 0-.65.25-1.24.66-1.68.38-.4 1.08-.85 1.08-1.47 0-.33-.27-.6-.6-.6-.73 0-1.5.72-1.5 1.5 0 .41.17.78.44 1.03.09.08.14.2.14.33 0 .28-.22.5-.5.5-.28 0-.5-.22-.5-.5 0-1.65 1.35-3 3-3 .85 0 1.63.35 2.21.91.55.53.89 1.26.89 2.09z" }
          ].map((social, index) => (
            <a 
              key={index}
              href="#" 
              className={`${social.color} w-14 h-14 rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all`}
              aria-label={social.name}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d={social.icon} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contacts;