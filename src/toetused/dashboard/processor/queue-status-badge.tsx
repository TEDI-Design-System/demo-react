import { Popover, StatusBadge, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../i18n/use-language';
import { formatDate } from '../../format/format';
import type { QueueApplication } from './processor-api';
import { daysLeft, isUrgent, STATUS_COLORS } from './queue-status';
import styles from './queue-status-badge.module.scss';

interface QueueStatusBadgeProps {
  application: QueueApplication;
}

export const QueueStatusBadge = ({ application }: Readonly<QueueStatusBadgeProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { status, deadline } = application;

  if (status !== 'in-progress' || !isUrgent(application)) {
    return <StatusBadge color={STATUS_COLORS[status]}>{t(`toetused.processorDashboard.status.${status}`)}</StatusBadge>;
  }

  return (
    <Popover>
      <Popover.Trigger>
        <StatusBadge color="danger" role="button" className={styles['queue-status-badge']}>
          {t('toetused.processorDashboard.urgent.badge')}
        </StatusBadge>
      </Popover.Trigger>
      <Popover.Content
        title={t('toetused.processorDashboard.urgent.title', { count: daysLeft(application) })}
        titleProps={{ element: 'h4', modifiers: 'h5' }}
        close
      >
        <Text modifiers="small">
          {t('toetused.processorDashboard.urgent.text', { date: formatDate(deadline, language) })}
        </Text>
      </Popover.Content>
    </Popover>
  );
};
