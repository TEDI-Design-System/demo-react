import { useTranslation } from 'react-i18next';

import { DEFAULT_LANGUAGE, isLanguage, type Language } from './i18n';

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const language: Language = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : DEFAULT_LANGUAGE;

  const changeLanguage = (next: Language) => {
    void i18n.changeLanguage(next);
  };

  return { language, changeLanguage };
};
