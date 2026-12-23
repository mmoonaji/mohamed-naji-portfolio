import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationEN from './locales/en.json';
import translationAR from './locales/ar.json';

const resources = {
  en: { translation: translationEN },
  ar: { translation: translationAR },
};

// Arabic is the default; only an explicit saved switch to English changes it.
const savedLng = typeof window !== 'undefined' ? localStorage.getItem('i18nextLng') : null;

i18n.use(initReactI18next).init({
  resources,
  lng: savedLng === 'en' ? 'en' : 'ar',
  fallbackLng: 'ar',
  supportedLngs: ['ar', 'en'],
  interpolation: {
    escapeValue: false, // not needed for react as it escapes by default
  },
});

export default i18n;
