import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import fr from './fr.json';

const saved = localStorage.getItem('lang') || 'en';

i18n.use(initReactI18next).init({
  lng: saved,
  fallbackLng: 'en',
  resources: { en:{ translation: en }, fr:{ translation: fr } }
});
export default i18n;

