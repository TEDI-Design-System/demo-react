import { EmptyState } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../navigation/app-link/app-link';

export const NotFound = () => {
  const { t } = useTranslation();

  return (
    <EmptyState
      icon={null}
      heading={t('notFound.title')}
      actions={
        <AppLink to="/toetused" activeOptions={{ exact: true }} visualType="primary" underline={false}>
          {t('notFound.backHome')}
        </AppLink>
      }
    >
      {t('notFound.description')}
    </EmptyState>
  );
};
