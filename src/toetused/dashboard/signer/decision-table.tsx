import {
  Button,
  EmptyState,
  StatusBadge,
  Table,
  type TableProps,
  type TableState,
  Text,
  Tooltip,
} from '@tedi-design-system/react/tedi';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../i18n/use-language';
import { formatAmount, formatDate } from '../../format/format';
import { PAGE_SIZES } from '../page-search';
import layout from '../queue-layout.module.scss';
import { DecisionDetails } from './decision-details';
import { OUTCOME_COLORS, statusDate } from './decision-status';
import styles from './decision-table.module.scss';
import type { Decision, DecisionStatus } from './signer-api';

type DecisionTableOptions = TableProps<Decision>;

const TABLE_ID = 'decisions';

// Outside the component: the table rebuilds its columns, and loses focus in them, when one of these changes
const COLLAPSE_PROPS: DecisionTableOptions['collapseProps'] = { arrowType: 'default' };

const renderDetails: DecisionTableOptions['renderSubComponent'] = ({ original }) => (
  <DecisionDetails decision={original} />
);

const getRowId = ({ id }: Decision) => id;

const COLUMN_CLASSES: Record<string, string> = {
  __select__: layout['queue-layout__select-column'],
  action: styles['decision-table__hidden-header'],
  __expand__: `${styles['decision-table__hidden-header']} ${layout['queue-layout__expand-column']}`,
};

const columnProps = (columnId: string) => ({ className: COLUMN_CLASSES[columnId] });

interface DecisionTableProps {
  decisions: Decision[];
  status: DecisionStatus;
  isFiltered: boolean;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export const DecisionTable = ({
  decisions,
  status,
  isFiltered,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: Readonly<DecisionTableProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [selection, setSelection] = useState<Record<string, boolean>>({});
  const isPending = status === 'pending';
  const selectedCount = decisions.filter(({ id }) => selection[id]).length;

  const columns = useMemo<DecisionTableOptions['columns']>(
    () => [
      {
        id: 'number',
        size: 150,
        header: () => <Text modifiers="small">{t('toetused.signerDashboard.fields.number')}</Text>,
        meta: { rowHeader: true },
        cell: ({ row: { original } }) => (
          <Text modifiers="small" className={styles['decision-table__number']}>
            {original.number}
          </Text>
        ),
      },
      {
        id: 'applicant',
        size: 532,
        header: () => <Text modifiers="small">{t('toetused.signerDashboard.fields.applicantAndProject')}</Text>,
        cell: ({ row: { original } }) => (
          <>
            <Text modifiers="small">{original.applicant.name}</Text>
            <Text modifiers="small" color="tertiary">
              {original.projectTitle}
            </Text>
          </>
        ),
      },
      {
        id: 'outcome',
        size: 200,
        header: () => <Text modifiers="small">{t('toetused.signerDashboard.fields.outcome')}</Text>,
        cell: ({ row: { original } }) => (
          <StatusBadge color={OUTCOME_COLORS[original.outcome]}>
            {t(`toetused.signerDashboard.outcome.${original.outcome}`)}
          </StatusBadge>
        ),
      },
      {
        id: 'amount',
        size: 120,
        header: () => <Text modifiers="small">{t('toetused.signerDashboard.fields.amount')}</Text>,
        cell: ({ row: { original } }) => (
          <Text modifiers="small">{formatAmount(original.allocatedAmount, language)}</Text>
        ),
      },
      {
        id: 'processor',
        size: 150,
        header: () => <Text modifiers="small">{t('toetused.signerDashboard.fields.processor')}</Text>,
        cell: ({ row: { original } }) => <Text modifiers="small">{original.processor}</Text>,
      },
      {
        id: 'date',
        size: 130,
        header: () => <Text modifiers="small">{t(`toetused.signerDashboard.date.${status}`)}</Text>,
        cell: ({ row: { original } }) => <Text modifiers="small">{formatDate(statusDate(original), language)}</Text>,
      },
      ...(isPending
        ? [
            {
              id: 'action',
              size: 150,
              header: () => <span className="visually-hidden">{t('toetused.signerDashboard.fields.action')}</span>,
              cell: () => <Button size="small">{t('toetused.signerDashboard.sign')}</Button>,
            },
          ]
        : []),
    ],
    [t, language, status, isPending],
  );

  // The table's own expand column is not listed, which puts it last
  const columnOrder = useMemo(() => ['__select__', ...columns.flatMap(({ id }) => id ?? [])], [columns]);

  const handleStateChange = ({ rowSelection, pagination }: TableState) => {
    if (rowSelection) setSelection(rowSelection);
    if (!pagination) return;

    if (pagination.pageSize !== pageSize) onPageSizeChange(pagination.pageSize);
    else if (pagination.pageIndex + 1 !== page) onPageChange(pagination.pageIndex + 1);
  };

  const clearSelection = () => {
    setSelection({});
    // The clear button disappears with the selection, so focus would be lost
    document.getElementById(`${TABLE_ID}-select-all`)?.focus();
  };

  return (
    <>
      {selectedCount > 0 && (
        <div className={styles['decision-table__selection']}>
          <Text modifiers="small" color="secondary">
            {t('toetused.signerDashboard.selection.count', { count: selectedCount })}
          </Text>
          <Tooltip>
            <Tooltip.Trigger>
              <Button size="small">{t('toetused.signerDashboard.selection.sign', { total: selectedCount })}</Button>
            </Tooltip.Trigger>
            <Tooltip.Content className={styles['decision-table__tooltip']}>
              {t('toetused.signerDashboard.selection.signHint')}
            </Tooltip.Content>
          </Tooltip>
          <Button visualType="link" size="small" underline={false} onClick={clearSelection}>
            {t('toetused.signerDashboard.selection.clear')}
          </Button>
        </div>
      )}
      <Table
        id={TABLE_ID}
        className={styles['decision-table']}
        data={decisions}
        columns={columns}
        getRowId={getRowId}
        columnProps={columnProps}
        size="small"
        borderless
        enableRowSelection={isPending}
        rowSelectionLabel={({ original }) =>
          t('toetused.signerDashboard.selection.row', { number: original.number, applicant: original.applicant.name })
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
            {t(isFiltered ? 'toetused.signerDashboard.empty.filtered' : `toetused.signerDashboard.empty.${status}`)}
          </EmptyState>
        }
        emptyStateRole="status"
      />
    </>
  );
};
