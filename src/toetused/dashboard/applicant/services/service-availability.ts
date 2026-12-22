import type { StatusBadgeColor } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../../i18n/use-language';
import { formatDate } from '../../../format/format';
import type { Service } from '../dashboard-api';

export const AVAILABILITY_COLORS: Record<Service['availability'], StatusBadgeColor> = {
  open: 'success',
  opens: 'neutral',
  continuous: 'brand',
};

export const useServiceAvailability = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const status = ({ availability, opensAt }: Service) =>
    availability === 'opens' && opensAt
      ? t('toetused.dashboard.availability.opensAt', { date: formatDate(opensAt, language) })
      : t(`toetused.dashboard.availability.${availability}`);

  const statusWithDeadline = (service: Service) =>
    service.availability === 'open' && service.deadline
      ? t('toetused.dashboard.availability.openUntil', { date: formatDate(service.deadline, language) })
      : status(service);

  return { status, statusWithDeadline };
};
