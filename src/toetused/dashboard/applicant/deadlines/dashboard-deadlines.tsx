import { useSuspenseQuery } from '@tanstack/react-query';
import { Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { useUserId } from '../../../session/use-user-id';
import { DashboardSectionCard } from '../../dashboard-section-card';
import { type CalendarDeadline, DeadlineCalendar } from '../../deadline-calendar';
import { DeadlineList } from '../../deadline-list';
import type { Deadline } from '../dashboard-api';
import { dashboardQueries } from '../dashboard-queries';

const needsAction = ({ kind }: Deadline) => kind === 'answer' || kind === 'draft-expires' || kind === 'report';

export const DashboardDeadlines = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <DashboardSectionCard title={t('toetused.dashboard.deadlines.title')} skeletonHeight={isMobile ? 80 : 560}>
      <Deadlines />
    </DashboardSectionCard>
  );
};

const Deadlines = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const userId = useUserId();
  const { data: deadlines } = useSuspenseQuery(dashboardQueries.deadlines(userId));

  const toItem = (deadline: Deadline): CalendarDeadline => ({
    id: deadline.id,
    date: deadline.date,
    color: needsAction(deadline) ? 'warning' : 'neutral',
    status: needsAction(deadline) ? 'warning' : 'inactive',
    text:
      deadline.kind === 'round-closes'
        ? t('toetused.dashboard.deadlines.kinds.round-closes', {
            title: t(`toetused.services.${deadline.serviceId}.name`),
          })
        : t(`toetused.dashboard.deadlines.kinds.${deadline.kind}`, { title: deadline.applicationTitle }),
  });

  if (!isMobile) {
    return (
      <DeadlineCalendar
        deadlines={deadlines.map(toItem)}
        statuses={[
          { type: 'warning', label: t('toetused.dashboard.deadlines.action') },
          { type: 'inactive', label: t('toetused.dashboard.deadlines.info') },
        ]}
      />
    );
  }

  const actionDeadlines = deadlines.filter(needsAction);

  if (actionDeadlines.length === 0) {
    return <Text color="secondary">{t('toetused.dashboard.deadlines.noneAction')}</Text>;
  }

  return <DeadlineList deadlines={actionDeadlines.map(toItem)} />;
};
