import { useTranslation } from 'react-i18next';

import { HOME_SECTION_IDS } from '../home/home-sections';

export interface PublicNavigationItem {
  label: string;
  hash: string;
}

export const usePublicNavigation = (): PublicNavigationItem[] => {
  const { t } = useTranslation();

  return [
    { label: t('toetused.publicNavigation.services'), hash: HOME_SECTION_IDS.services },
    { label: t('toetused.publicNavigation.howToApply'), hash: HOME_SECTION_IDS.howToApply },
    { label: t('toetused.publicNavigation.successStories'), hash: HOME_SECTION_IDS.successStories },
    { label: t('toetused.publicNavigation.faq'), hash: HOME_SECTION_IDS.faq },
  ];
};
