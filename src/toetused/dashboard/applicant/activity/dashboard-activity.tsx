import { useSuspenseQuery } from '@tanstack/react-query';
import { Timeline } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../../i18n/use-language';
import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { formatDate, formatTime } from '../../../format/format';
import { useUserId } from '../../../session/use-user-id';
import { DashboardSectionCard } from '../../dashboard-section-card';
import type { ActivityEvent } from '../dashboard-api';
import { dashboardQueries } from '../dashboard-queries';

const LATEST_COUNT = 5;

const selectLatest = (events: ActivityEvent[]) =>
  events.toSorted((a, b) => dayjs(b.occurredAt).valueOf() - dayjs(a.occurredAt).valueOf()).slice(0, LATEST_COUNT);

export const DashboardActivity = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  if (isMobile) return null;

  return (
    <DashboardSectionCard title={t('toetused.dashboard.activity.title')} skeletonHeight={280}>
      <ActivityTimeline />
    </DashboardSectionCard>
  );
};

const ActivityTimeline = () => {
  const userId = useUserId();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { data: events } = useSuspenseQuery({ ...dashboardQueries.activity(userId), select: selectLatest });

  return (
    <Timeline>
      {events.map(({ id, type, occurredAt, applicationTitle, applicationNumber, actor }) => (
        <Timeline.Item key={id} timings={[formatDate(occurredAt, language), formatTime(occurredAt, language)]}>
          <Timeline.Title>{t(`toetused.dashboard.activity.types.${type}`)}</Timeline.Title>
          <Timeline.Description>
            {actor
              ? t('toetused.dashboard.activity.withActor', { title: applicationTitle, actor })
              : t('toetused.dashboard.activity.withNumber', { title: applicationTitle, number: applicationNumber })}
          </Timeline.Description>
        </Timeline.Item>
      ))}
    </Timeline>
  );
};
