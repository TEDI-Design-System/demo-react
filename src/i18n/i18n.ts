import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import et from './locales/et.json';

export const LANGUAGES = ['et', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'et';
const STORAGE_LANGUAGE_KEY = 'demo-language';

export const isLanguage = (value: unknown): value is Language => LANGUAGES.some((language) => language === value);

const getStoredLanguage = (): Language => {
  const stored = localStorage.getItem(STORAGE_LANGUAGE_KEY);
  return isLanguage(stored) ? stored : DEFAULT_LANGUAGE;
};

i18n.on('languageChanged', (language) => {
  if (isLanguage(language)) {
    localStorage.setItem(STORAGE_LANGUAGE_KEY, language);
    document.documentElement.lang = language;
  }
});

void i18n.use(initReactI18next).init({
  resources: {
    et: { translation: et },
    en: { translation: en },
  },
  lng: getStoredLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: [...LANGUAGES],
  interpolation: {
    // React already escapes rendered values
    escapeValue: false,
  },
});

export default i18n;
