import { Label, ProgressBar, Text, TextGroup } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../i18n/use-language';
import { formatAmount, formatDate, formatNumber } from '../../format/format';
import type { QueueApplication } from './processor-api';
import styles from './queue-details.module.scss';
import { daysLeft, isCompleted, STAGE_COUNT, STAGES } from './queue-status';

interface QueueDetailsProps {
  application: QueueApplication;
}

export const QueueDetails = ({ application }: Readonly<QueueDetailsProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { applicant, title, status, processor, assessment, lastActivity } = application;
  const { representative } = applicant;

  const eventStart = formatDate(application.eventStart);
  const eventEnd = formatDate(application.eventEnd);
  const deadline = formatDate(application.deadline);

  const applicationFields = [
    {
      label: t('toetused.processorDashboard.fields.representative'),
      value: `${representative.name}, ${representative.phone}`,
    },
    { label: t('toetused.processorDashboard.fields.project'), value: title },
    {
      label: t('toetused.processorDashboard.fields.eventDates'),
      value: eventStart === eventEnd ? eventStart : `${eventStart}–${eventEnd}`,
    },
    {
      label: t('toetused.processorDashboard.fields.requestedAmount'),
      value: `${formatAmount(application.requestedAmount, language)} / ${formatAmount(application.projectCost, language)}`,
    },
    {
      label: t('toetused.processorDashboard.fields.processor'),
      value: processor
        ? t('toetused.processorDashboard.details.processorAssigned', {
            name: processor.name,
            date: formatDate(processor.assignedAt),
          })
        : t('toetused.processorDashboard.details.unassigned'),
    },
  ];

  const processingFields = [
    {
      label: t('toetused.processorDashboard.fields.processingDeadline'),
      value: isCompleted(application)
        ? deadline
        : t('toetused.processorDashboard.details.deadline', { count: daysLeft(application), date: deadline }),
    },
    {
      label: t('toetused.processorDashboard.fields.assessment'),
      value: assessment
        ? t('toetused.processorDashboard.details.assessment', {
            count: assessment.assessed,
            total: assessment.total,
            average: formatNumber(assessment.average, language),
          })
        : t('toetused.processorDashboard.details.notAssessed'),
    },
    {
      label: t('toetused.processorDashboard.fields.infoRequests'),
      value: t('toetused.processorDashboard.details.infoRequests', { count: application.infoRequestCount }),
    },
    {
      label: t('toetused.processorDashboard.fields.lastActivity'),
      value: t('toetused.processorDashboard.details.lastActivity', {
        date: formatDate(lastActivity.occurredAt),
        activity: t(`toetused.processorDashboard.activity.${lastActivity.type}`, { actor: lastActivity.actor }),
      }),
    },
  ];

  return (
    <div className={styles['queue-details']}>
      <div className={styles['queue-details__fields']}>
        <FieldList fields={applicationFields} />
        <FieldList fields={processingFields} />
      </div>
      <ProgressBar
        small
        value={(STAGES[status] / STAGE_COUNT) * 100}
        ariaLabel={t('toetused.processorDashboard.details.progress')}
        helper={{
          text: t('toetused.processorDashboard.details.stage', {
            stage: STAGES[status],
            total: STAGE_COUNT,
            name: t(`toetused.processorDashboard.stages.${status}`),
          }),
        }}
      />
    </div>
  );
};

interface FieldListProps {
  fields: { label: string; value: string }[];
}

const FieldList = ({ fields }: Readonly<FieldListProps>) => (
  <TextGroup.List
    type="horizontal"
    labelWidth="10.25rem"
    rowGap="var(--layout-grid-gutters-08)"
    items={fields.map(({ label, value }) => ({
      label: (
        <Label as="span" isSmall>
          {label}
        </Label>
      ),
      value: <Text modifiers="small">{value}</Text>,
    }))}
  />
);
