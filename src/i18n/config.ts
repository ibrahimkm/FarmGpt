import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          welcome: 'Welcome to FarmGpt',
          disease_detection: 'Disease Detection',
          advisory_chat: 'Advisory Chat',
          weather: 'Weather Forecast',
          market_rates: 'Market Rates',
          login: 'Login',
          register: 'Register',
          logout: 'Logout',
          farmer_dashboard: 'Farmer Dashboard',
          admin_panel: 'Admin Panel',
          upload_image: 'Upload Plant Image',
          analyzing: 'Analyzing...',
          ask_advisor: 'Ask your AI Advisor...',
          current_temp: 'Current Temperature',
          humidity: 'Humidity',
          wind_speed: 'Wind Speed',
        }
      },
      hi: {
        translation: {
          welcome: 'एग्रीइंटेल में आपका स्वागत है',
          disease_detection: 'रोग पहचान',
          advisory_chat: 'सलाहकार चैट',
          weather: 'मौसम का पूर्वानुमान',
          market_rates: 'बाजार दरें',
          login: 'लॉगिन',
          register: 'पंजीकरण',
          logout: 'लॉगआउट',
          farmer_dashboard: 'किसान डैशबोर्ड',
          admin_panel: 'एडमिन पैनल',
          upload_image: 'पौधे की छवि अपलोड करें',
          analyzing: 'विश्लेषण कर रहा है...',
          ask_advisor: 'अपने एआई सलाहकार से पूछें...',
          current_temp: 'वर्तमान तापमान',
          humidity: 'नमी',
          wind_speed: 'हवा की गति',
        }
      }
    }
  });

export default i18n;
