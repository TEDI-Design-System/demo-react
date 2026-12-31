import {
  Button,
  EmptyState,
  StatusBadge,
  Table,
  type TableProps,
  type TableState,
  Text,
} from '@tedi-design-system/react/tedi';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../i18n/use-language';
import { formatAmount, formatDate } from '../../format/format';
import { PAGE_SIZES } from '../page-search';
import layout from '../queue-layout.module.scss';
import type { QueueApplication } from './processor-api';
import { QueueDetails } from './queue-details';
import { QueueRowActions } from './queue-row-actions';
import { QueueRowMenu } from './queue-row-menu';
import { isUrgent, type QueueTab, STATUS_COLORS } from './queue-status';
import styles from './queue-table.module.scss';
import { UrgentDeadlineBadge } from './urgent-deadline-badge';

type QueueTableOptions = TableProps<QueueApplication>;

// Outside the component: the table rebuilds its columns, and closes an open menu or popover, when one of these changes
const COLLAPSE_PROPS: QueueTableOptions['collapseProps'] = { arrowType: 'default' };

const renderDetails: QueueTableOptions['renderSubComponent'] = ({ original }) => (
  <QueueDetails application={original} />
);

const getRowId = ({ id }: QueueApplication) => id;

const COLUMN_CLASSES: Record<string, string> = {
  __select__: layout['queue-layout__select-column'],
  action: styles['queue-table__hidden-header'],
  conversation: styles['queue-table__hidden-header'],
  menu: styles['queue-table__hidden-header'],
  __expand__: `${styles['queue-table__hidden-header']} ${layout['queue-layout__expand-column']}`,
};

const columnProps = (columnId: string) => ({ className: COLUMN_CLASSES[columnId] });

interface QueueTableProps {
  applications: QueueApplication[];
  tab: QueueTab;
  isFiltered: boolean;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export const QueueTable = ({
  applications,
  tab,
  isFiltered,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: Readonly<QueueTableProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [selection, setSelection] = useState<Record<string, boolean>>({});
  const selectedCount = applications.filter(({ id }) => selection[id]).length;

  const columns = useMemo<QueueTableOptions['columns']>(
    () => [
      {
        id: 'number',
        size: 130,
        header: () => <Text modifiers="small">{t('toetused.processorDashboard.fields.number')}</Text>,
        meta: { rowHeader: true },
        cell: ({ row: { original } }) => (
          <Text modifiers="small" className={styles['queue-table__number']}>
            {original.number}
          </Text>
        ),
      },
      {
        id: 'applicant',
        size: 460,
        header: () => <Text modifiers="small">{t('toetused.processorDashboard.fields.applicantAndProject')}</Text>,
        cell: ({ row: { original } }) => (
          <>
            <Text modifiers="small">{original.applicant.name}</Text>
            <Text modifiers="small" color="tertiary">
              {original.title}
            </Text>
          </>
        ),
      },
      {
        id: 'amount',
        size: 120,
        header: () => <Text modifiers="small">{t('toetused.processorDashboard.fields.amount')}</Text>,
        cell: ({ row: { original } }) => (
          <Text modifiers="small">{formatAmount(original.requestedAmount, language)}</Text>
        ),
      },
      {
        id: 'submitted',
        size: 120,
        header: () => <Text modifiers="small">{t('toetused.processorDashboard.fields.submitted')}</Text>,
        cell: ({ row: { original } }) => <Text modifiers="small">{formatDate(original.submittedAt, language)}</Text>,
      },
      {
        id: 'deadline',
        size: 120,
        header: () => <Text modifiers="small">{t('toetused.processorDashboard.fields.deadline')}</Text>,
        cell: ({ row: { original } }) =>
          isUrgent(original) ? (
            <UrgentDeadlineBadge application={original}>
              {formatDate(original.deadline, language)}
              <span className="visually-hidden">, {t('toetused.processorDashboard.urgent.badge')}</span>
            </UrgentDeadlineBadge>
          ) : (
            <Text modifiers="small">{formatDate(original.deadline, language)}</Text>
          ),
      },
      {
        id: 'status',
        size: 200,
        header: () => <Text modifiers="small">{t('toetused.processorDashboard.fields.status')}</Text>,
        cell: ({ row: { original } }) => (
          <StatusBadge color={STATUS_COLORS[original.status]}>
            {t(`toetused.processorDashboard.status.${original.status}`)}
          </StatusBadge>
        ),
      },
      {
        id: 'action',
        size: 170,
        header: () => <span className="visually-hidden">{t('toetused.processorDashboard.fields.action')}</span>,
        cell: ({ row: { original } }) => <QueueRowActions status={original.status} />,
      },
      {
        id: 'conversation',
        size: 56,
        header: () => <span className="visually-hidden">{t('toetused.processorDashboard.fields.conversation')}</span>,
        cell: ({ row: { original } }) =>
          original.hasConversation && (
            <Button visualType="neutral" icon="chat">
              {t('toetused.processorDashboard.actions.openConversation', { number: original.number })}
            </Button>
          ),
      },
      {
        id: 'menu',
        size: 56,
        header: () => <span className="visually-hidden">{t('toetused.processorDashboard.fields.menu')}</span>,
        cell: ({ row: { original } }) => <QueueRowMenu applicationNumber={original.number} />,
      },
    ],
    [t, language],
  );

  // The table's own expand column is not listed, which puts it last
  const columnOrder = useMemo(() => ['__select__', ...columns.flatMap(({ id }) => id ?? [])], [columns]);

  const handleStateChange = ({ rowSelection, pagination }: TableState) => {
    if (rowSelection) setSelection(rowSelection);
    if (!pagination) return;

    if (pagination.pageSize !== pageSize) onPageSizeChange(pagination.pageSize);
    else if (pagination.pageIndex + 1 !== page) onPageChange(pagination.pageIndex + 1);
  };

  return (
    <>
      {selectedCount > 0 && (
        <div className={styles['queue-table__selection']}>
          <Text modifiers="small" color="secondary">
            {t('toetused.processorDashboard.selection.count', { count: selectedCount })}
          </Text>
          {tab !== 'completed' && (
            <Button size="small" visualType="secondary">
              {t('toetused.processorDashboard.selection.assign')}
            </Button>
          )}
          <Button size="small" visualType="neutral">
            {t('toetused.processorDashboard.selection.exportCsv')}
          </Button>
        </div>
      )}
      <Table
        id="queue"
        className={styles['queue-table']}
        data={applications}
        columns={columns}
        getRowId={getRowId}
        columnProps={columnProps}
        size="small"
        borderless
        enableRowSelection
        rowSelectionLabel={({ original }) =>
          t('toetused.processorDashboard.selection.row', {
            number: original.number,
            applicant: original.applicant.name,
          })
        }
        highlightSelectedRows={false}
        renderSubComponent={renderDetails}
        collapseProps={COLLAPSE_PROPS}
        pagination={{
          pageSizeOptions: PAGE_SIZES,
          paginationProps: { className: layout['queue-layout__pagination'] },
        }}
        autoResetPageIndex={false}
        state={{ rowSelection: selection, columnOrder, pagination: { pageIndex: page - 1, pageSize } }}
        onStateChange={handleStateChange}
        emptyState={
          <EmptyState type="inside">
            {t(isFiltered ? 'toetused.processorDashboard.empty.filtered' : `toetused.processorDashboard.empty.${tab}`)}
          </EmptyState>
        }
        emptyStateRole="status"
      />
    </>
  );
};
