import { Popover, StatusBadge, Text } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../i18n/use-language';
import { formatDate } from '../../format/format';
import type { QueueApplication } from './processor-api';
import { daysLeft } from './queue-status';
import styles from './urgent-deadline-badge.module.scss';

interface UrgentDeadlineBadgeProps {
  application: QueueApplication;
  children: ReactNode;
}

export const UrgentDeadlineBadge = ({ application, children }: Readonly<UrgentDeadlineBadgeProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <Popover>
      <Popover.Trigger>
        <StatusBadge color="danger" role="button" className={styles['urgent-deadline-badge']}>
          {children}
        </StatusBadge>
      </Popover.Trigger>
      <Popover.Content
        title={t('toetused.processorDashboard.urgent.title', { count: daysLeft(application) })}
        titleProps={{ element: 'h4', modifiers: 'h5' }}
        close
      >
        <Text modifiers="small">
          {t('toetused.processorDashboard.urgent.text', { date: formatDate(application.deadline, language) })}
        </Text>
      </Popover.Content>
    </Popover>
  );
};
