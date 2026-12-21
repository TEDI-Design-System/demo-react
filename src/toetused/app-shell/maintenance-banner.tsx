import { Alert } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../i18n/use-language';
import { formatDate } from '../format/format';

const DISMISSED_KEY = 'toetused.maintenanceDismissed';

export const MaintenanceBanner = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [isDismissed, setIsDismissed] = useState(() => sessionStorage.getItem(DISMISSED_KEY) === '1');

  if (isDismissed) {
    return null;
  }

  const date = dayjs().add(10, 'day').format('YYYY-MM-DD');

  const dismiss = () => {
    sessionStorage.setItem(DISMISSED_KEY, '1');
    setIsDismissed(true);
  };

  return (
    <Alert
      type="warning"
      isGlobal
      role="none"
      title={t('toetused.maintenance.title', { date: formatDate(date, language) })}
      onClose={dismiss}
    >
      {t('toetused.maintenance.text')}
    </Alert>
  );
};
