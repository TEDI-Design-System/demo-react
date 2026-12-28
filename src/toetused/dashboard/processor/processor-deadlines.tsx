import { useSuspenseQuery } from '@tanstack/react-query';
import { Heading } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useUserId } from '../../session/use-user-id';
import { DashboardSectionCard } from '../dashboard-section-card';
import { type CalendarDeadline, DeadlineCalendar } from '../deadline-calendar';
import { AttentionTable } from './attention-table';
import type { ApplicationDeadline, ProcessorDeadline } from './processor-api';
import styles from './processor-deadlines.module.scss';
import { processorQueries } from './processor-queries';
import { deadlineColor, nextStep } from './queue-status';

const NEAREST_COUNT = 3;

const isApplication = (deadline: ProcessorDeadline): deadline is ApplicationDeadline => deadline.kind === 'application';

const nearestDeadlines = (deadlines: ProcessorDeadline[]) => [
  ...deadlines.filter(isApplication).slice(0, NEAREST_COUNT),
  ...deadlines.filter((deadline) => !isApplication(deadline)),
];

// The api returns the nearest first, so the first application of each step is the most urgent one
const mostUrgentByStep = (deadlines: ProcessorDeadline[]) =>
  deadlines
    .filter(isApplication)
    .filter(
      (application, index, applications) =>
        nextStep(application) && applications.findIndex((other) => nextStep(other) === nextStep(application)) === index,
    );

export const ProcessorDeadlines = () => {
  const { t } = useTranslation();

  return (
    <DashboardSectionCard
      title={t('toetused.processorDashboard.deadlines.title')}
      subtitle={t('toetused.processorDashboard.deadlines.subtitle')}
      skeletonHeight={500}
      small
    >
      <Deadlines />
    </DashboardSectionCard>
  );
};

const Deadlines = () => {
  const { t } = useTranslation();
  const userId = useUserId();
  const { data: deadlines } = useSuspenseQuery(processorQueries.deadlines(userId));

  const deadlineText = (deadline: ProcessorDeadline) => {
    if (!isApplication(deadline)) return t('toetused.processorDashboard.deadlines.roundCloses');

    return deadline.status === 'signing'
      ? t('toetused.processorDashboard.deadlines.signing', { number: deadline.number })
      : t('toetused.processorDashboard.deadlines.decision', { number: deadline.number });
  };

  const toItem = (deadline: ProcessorDeadline): CalendarDeadline => ({
    id: deadline.id,
    date: deadline.deadline,
    color: deadlineColor(deadline),
    status: 'success',
    text: deadlineText(deadline),
  });

  return (
    <DeadlineCalendar
      deadlines={deadlines.map(toItem)}
      statuses={[{ type: 'success', label: t('toetused.processorDashboard.fields.deadline') }]}
      hideLegend
      title={t('toetused.processorDashboard.deadlines.nearest')}
      nearest={nearestDeadlines(deadlines).map(toItem)}
      small
    >
      <div className={styles['processor-deadlines__attention']}>
        <Heading element="h3" modifiers={['small', 'bold']}>
          {t('toetused.processorDashboard.deadlines.attention')}
        </Heading>
        <AttentionTable applications={mostUrgentByStep(deadlines)} />
      </div>
    </DeadlineCalendar>
  );
};
