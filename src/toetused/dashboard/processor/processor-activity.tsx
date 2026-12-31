import { useSuspenseQuery } from '@tanstack/react-query';
import { Text } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

import { formatDate, formatTime } from '../../format/format';
import { useUserId } from '../../session/use-user-id';
import { DashboardSectionCard } from '../dashboard-section-card';
import { MetaLine } from '../meta-line';
import styles from './processor-activity.module.scss';
import { processorQueries } from './processor-queries';

export const ProcessorActivity = () => {
  const { t } = useTranslation();

  return (
    <DashboardSectionCard title={t('toetused.processorDashboard.recentActivity.title')} skeletonHeight={150} small>
      <ActivityList />
    </DashboardSectionCard>
  );
};

const ActivityList = () => {
  const { t } = useTranslation();
  const userId = useUserId();
  const { data: activities } = useSuspenseQuery(processorQueries.activity(userId));

  const activityTime = (occurredAt: string) => {
    const today = dayjs();
    const time = formatTime(occurredAt);

    if (today.isSame(occurredAt, 'day')) return t('toetused.processorDashboard.recentActivity.today', { time });
    if (today.subtract(1, 'day').isSame(occurredAt, 'day')) {
      return t('toetused.processorDashboard.recentActivity.yesterday', { time });
    }

    return formatDate(occurredAt);
  };

  if (activities.length === 0) {
    return <Text modifiers="small">{t('toetused.processorDashboard.recentActivity.none')}</Text>;
  }

  return (
    <ul className={styles['processor-activity']}>
      {activities.map(({ id, number, lastActivity: { type, actor, occurredAt } }) => (
        <li key={id} className={styles['processor-activity__item']}>
          <Text modifiers={['small', 'bold']}>{t(`toetused.processorDashboard.activity.${type}`, { actor })}</Text>
          <MetaLine items={[number, activityTime(occurredAt)]} modifiers="small" />
        </li>
      ))}
    </ul>
  );
};
