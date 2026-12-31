import { Button, StatusBadge, Table, type TableProps, Text } from '@tedi-design-system/react/tedi';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { formatDayMonth } from '../../format/format';
import { MetaLine } from '../meta-line';
import styles from './attention-table.module.scss';
import type { ApplicationDeadline } from './processor-api';
import { deadlineColor, nextStep } from './queue-status';

type AttentionTableOptions = TableProps<ApplicationDeadline>;

const getRowId = ({ id }: ApplicationDeadline) => id;

const columnProps = (columnId: string) =>
  columnId === 'action' ? { className: styles['attention-table__action'] } : undefined;

interface AttentionTableProps {
  applications: ApplicationDeadline[];
}

export const AttentionTable = ({ applications }: Readonly<AttentionTableProps>) => {
  const { t } = useTranslation();

  const columns = useMemo<AttentionTableOptions['columns']>(
    () => [
      {
        id: 'application',
        size: 257,
        header: () => <Text modifiers="small">{t('toetused.processorDashboard.fields.application')}</Text>,
        meta: { rowHeader: true },
        cell: ({ row: { original } }) => {
          const step = nextStep(original);

          return (
            <>
              <MetaLine items={[original.number, original.applicantName]} modifiers="small" color="primary" />
              {step && (
                <Text modifiers="small" color="tertiary">
                  {t(`toetused.processorDashboard.nextStep.${step}`)}
                </Text>
              )}
            </>
          );
        },
      },
      {
        id: 'deadline',
        size: 120,
        header: () => <Text modifiers="small">{t('toetused.processorDashboard.fields.deadline')}</Text>,
        cell: ({ row: { original } }) => (
          <StatusBadge color={deadlineColor(original)}>{formatDayMonth(original.deadline)}</StatusBadge>
        ),
      },
      {
        id: 'action',
        size: 90,
        header: () => <span className="visually-hidden">{t('toetused.processorDashboard.fields.action')}</span>,
        cell: ({ row: { original } }) => (
          <Button visualType="link">
            {t('toetused.processorDashboard.actions.open')}
            <span className="visually-hidden"> {original.number}</span>
          </Button>
        ),
      },
    ],
    [t],
  );

  return (
    <Table
      id="attention"
      data={applications}
      columns={columns}
      getRowId={getRowId}
      columnProps={columnProps}
      size="small"
      borderless
      emptyState={<Text modifiers="small">{t('toetused.processorDashboard.deadlines.noneAttention')}</Text>}
    />
  );
};
