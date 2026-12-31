import type { StatusBadgeColor } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { formatDate } from '../../../format/format';
import type { Service } from '../../../services/service';

export const AVAILABILITY_COLORS: Record<Service['availability'], StatusBadgeColor> = {
  open: 'success',
  opens: 'neutral',
  continuous: 'brand',
};

export const useServiceAvailability = () => {
  const { t } = useTranslation();

  const status = ({ availability, opensAt }: Service) =>
    availability === 'opens' && opensAt
      ? t('toetused.dashboard.availability.opensAt', { date: formatDate(opensAt) })
      : t(`toetused.dashboard.availability.${availability}`);

  const statusWithDeadline = (service: Service) =>
    service.availability === 'open' && service.deadline
      ? t('toetused.dashboard.availability.openUntil', { date: formatDate(service.deadline) })
      : status(service);

  return { status, statusWithDeadline };
};
