import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enBanner from './locales/en/banner.json';
import enHome from './locales/en/home.json';
import enCommissions from './locales/en/commissions.json';
import enInterests from './locales/en/interests.json';

import ptBanner from './locales/pt/banner.json';
import ptHome from './locales/pt/home.json';
import ptCommissions from './locales/pt/commissions.json';
import ptInterests from './locales/pt/interests.json';


i18n.use(initReactI18next).init({
  resources: {
    en: {
      common: enBanner,
      home: enHome,
      commissions: enCommissions,
      interests: enInterests
    },
    pt: {
      common: ptBanner,
      home: ptHome,
      commissions: ptCommissions,
      interests: ptInterests
    },
  },
  lng: localStorage.getItem('lang') || 'en',
  fallbackLng: 'en',
  defaultNS: 'common', // usado quando nenhum namespace é passado no useTranslation()
  ns: ['common', 'home', 'commissions'],
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (lng) => {
  localStorage.setItem('lang', lng);
});

export default i18n;