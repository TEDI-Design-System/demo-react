import { Alert, Button } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

interface RetryAlertProps {
  title: string;
  children?: ReactNode;
  onRetry: () => void;
}

export const RetryAlert = ({ title, children, onRetry }: Readonly<RetryAlertProps>) => {
  const { t } = useTranslation();

  return (
    <Alert
      type="danger"
      role="alert"
      title={title}
      action={
        <Button visualType="secondary" size="small" onClick={onRetry}>
          {t('toetused.dashboard.error.retry')}
        </Button>
      }
    >
      {children}
    </Alert>
  );
};
