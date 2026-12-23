import { useTranslation } from 'react-i18next';

import layout from '../queue-layout.module.scss';
import { SummaryCard } from '../summary-card';

interface ProcessorSummaryProps {
  unassigned: number;
  mine: number;
  infoRequested: number;
  urgent: number;
}

export const ProcessorSummary = ({ unassigned, mine, infoRequested, urgent }: Readonly<ProcessorSummaryProps>) => {
  const { t } = useTranslation();

  return (
    <ul className={`${layout['queue-layout__summary']} ${layout['queue-layout__summary--four-columns']}`}>
      <SummaryCard
        count={unassigned}
        label={t('toetused.processorDashboard.summary.new', { count: unassigned })}
        badge={{ color: 'brand', text: t('toetused.processorDashboard.summary.newBadge') }}
      />
      <SummaryCard count={mine} label={t('toetused.processorDashboard.summary.mine')} />
      <SummaryCard
        count={infoRequested}
        label={t('toetused.processorDashboard.summary.infoRequested')}
        badge={{ color: 'warning', text: t('toetused.processorDashboard.summary.infoRequestedBadge') }}
      />
      <SummaryCard
        count={urgent}
        label={t('toetused.processorDashboard.summary.urgent')}
        badge={{ color: 'danger', text: t('toetused.processorDashboard.summary.urgentBadge') }}
      />
    </ul>
  );
};
