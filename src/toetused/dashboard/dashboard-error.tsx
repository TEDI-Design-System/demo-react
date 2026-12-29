import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { RetryAlert } from '../async-section/retry-alert';

export const DashboardError = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { reset } = useQueryErrorResetBoundary();

  useEffect(() => {
    reset();
  }, [reset]);

  return (
    <RetryAlert title={t('toetused.dashboard.error.title')} onRetry={() => void router.invalidate()}>
      {t('toetused.dashboard.error.text')}
    </RetryAlert>
  );
};
