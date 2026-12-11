import { Heading, Text, VerticalSpacing } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../navigation/app-link/app-link';

export const NotFound = () => {
  const { t } = useTranslation();

  return (
    <VerticalSpacing>
      <Heading element="h1">{t('notFound.title')}</Heading>
      <Text>{t('notFound.description')}</Text>
      <AppLink to="/toetused">{t('notFound.backHome')}</AppLink>
    </VerticalSpacing>
  );
};
