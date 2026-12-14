import { useRouter } from '@tanstack/react-router';
import { Button, EmptyState } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

export const ServerError = () => {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <EmptyState
      icon={null}
      heading={t('serverError.title')}
      actions={<Button onClick={() => void router.invalidate()}>{t('serverError.retry')}</Button>}
    >
      {t('serverError.description')}
    </EmptyState>
  );
};
