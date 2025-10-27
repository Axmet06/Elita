import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationRU from './locales/ru/translation.json';
import translationKY from './locales/ky/translation.json';

// the translations
const resources = {
  ru: {
    translation: translationRU
  },
  ky: {
    translation: translationKY
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "ru", // default language
    fallbackLng: "ru", // fallback language
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;