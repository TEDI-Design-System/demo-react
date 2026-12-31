import { Header } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { LANGUAGES } from '../../i18n/i18n';
import { useLanguage } from '../../i18n/use-language';

export const LanguageMenu = () => {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();

  return (
    <Header.Language
      currentLanguage={t(`languages.${language}.short`)}
      languages={LANGUAGES.map((option) => ({
        label: t(`languages.${option}.short`),
        'aria-label': t(`languages.${option}.name`),
        isSelected: option === language,
        onClick: ({ onToggle }) => {
          onToggle(false);
          changeLanguage(option);
        },
      }))}
    />
  );
};
