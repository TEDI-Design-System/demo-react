import { useSuspenseQuery } from '@tanstack/react-query';
import {
  Alert,
  Button,
  EmptyState,
  Heading,
  StatusBadge,
  type StatusBadgeColor,
  Table,
  TableCard,
  type TableProps,
  Text,
  useBreakpoint,
} from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../i18n/use-language';
import { useIsMobile } from '../app-shell/use-is-mobile';
import { formatAmount, formatDate } from '../format/format';
import { useUserId } from '../session/use-user-id';
import { TitledCard } from '../titled-card/titled-card';
import type { Contract, ReportStatus } from './report-api';
import styles from './report-contracts.module.scss';
import { reportQueries } from './report-queries';

const STATUS_COLORS: Record<ReportStatus, StatusBadgeColor> = {
  missing: 'warning',
  approved: 'success',
};

const COLUMN_CLASSES: Record<string, string> = {
  contract: styles['report-contracts__nowrap'],
  amount: styles['report-contracts__nowrap'],
  action: styles['report-contracts__action'],
};

const columnProps = (columnId: string) => ({ className: COLUMN_CLASSES[columnId] });

const getRowId = ({ id }: Contract) => id;

const isMissing = ({ reportStatus }: Contract) => reportStatus === 'missing';

const missingFirstThenLatestDeadline = (a: Contract, b: Contract) =>
  Number(isMissing(b)) - Number(isMissing(a)) || dayjs(b.reportDeadline).valueOf() - dayjs(a.reportDeadline).valueOf();

const selectSorted = (contracts: Contract[]) => contracts.toSorted(missingFirstThenLatestDeadline);

export const ReportContracts = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const userId = useUserId();
  const { data: contracts } = useSuspenseQuery({ ...reportQueries.contracts(userId), select: selectSorted });

  if (contracts.length === 0) {
    return (
      <TitledCard title={t('toetused.reports.contracts.title')}>
        <EmptyState type="inside">{t('toetused.reports.contracts.empty')}</EmptyState>
      </TitledCard>
    );
  }

  return (
    <>
      {contracts.filter(isMissing).map(({ id, projectTitle, applicationNumber, reportDeadline }) => (
        <Alert
          key={id}
          type="warning"
          role="none"
          titleElement="h2"
          title={t('toetused.reports.missing.title', { date: formatDate(reportDeadline) })}
        >
          {t('toetused.reports.missing.text', { title: projectTitle, number: applicationNumber })}
        </Alert>
      ))}
      {isMobile ? <ContractCards contracts={contracts} /> : <ContractTable contracts={contracts} />}
    </>
  );
};

interface ContractsProps {
  contracts: Contract[];
}

const ContractTable = ({ contracts }: Readonly<ContractsProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const breakpoint = useBreakpoint();

  const columns: TableProps<Contract>['columns'] = [
    {
      id: 'project',
      size: 812,
      header: t('toetused.reports.fields.project'),
      meta: { rowHeader: true },
      cell: ({ row: { original } }) => (
        <>
          <Text>{original.projectTitle}</Text>
          <Text modifiers="small" color="secondary">
            {t(`toetused.services.${original.serviceId}.name`)},{' '}
            <span className={styles['report-contracts__nowrap']}>{original.applicationNumber}</span>
          </Text>
        </>
      ),
    },
    {
      id: 'contract',
      size: 160,
      header: t('toetused.reports.fields.contract'),
      cell: ({ row: { original } }) => original.number,
    },
    {
      id: 'amount',
      size: 120,
      header: t('toetused.reports.fields.amount'),
      cell: ({ row: { original } }) => formatAmount(original.amount, language),
    },
    {
      id: 'deadline',
      size: 160,
      header: t('toetused.reports.fields.deadline'),
      cell: ({ row: { original } }) => formatDate(original.reportDeadline),
    },
    {
      id: 'status',
      size: 190,
      header: t('toetused.reports.fields.status'),
      cell: ({ row: { original } }) => <ReportStatusBadge status={original.reportStatus} />,
    },
    {
      id: 'action',
      size: 110,
      header: () => <span className="visually-hidden">{t('toetused.reports.fields.action')}</span>,
      cell: ({ row: { original } }) => <ReportButton status={original.reportStatus} />,
    },
  ];

  return (
    <TitledCard title={t('toetused.reports.contracts.title')}>
      <Table
        data={contracts}
        columns={columns}
        getRowId={getRowId}
        columnProps={columnProps}
        // With the default padding the action column does not fit next to the side navigation
        size={breakpoint === 'lg' ? 'small' : undefined}
        borderless
      />
    </TitledCard>
  );
};

const ContractCards = ({ contracts }: Readonly<ContractsProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <section className={styles['report-contracts__cards']}>
      <Heading element="h2" modifiers="h3">
        {t('toetused.reports.contracts.title')}
      </Heading>
      <ul className={styles['report-contracts__list']}>
        {contracts.map((contract) => (
          <li key={contract.id}>
            <TableCard
              title={contract.projectTitle}
              subtitle={`${t(`toetused.services.${contract.serviceId}.name`)}, ${contract.applicationNumber}`}
              layout="vertical"
              rowGap="var(--layout-grid-gutters-08)"
              rows={[
                { label: <ReportStatusBadge status={contract.reportStatus} />, value: null },
                { label: t('toetused.reports.fields.contract'), value: contract.number },
                { label: t('toetused.reports.fields.amount'), value: formatAmount(contract.amount, language) },
                { label: t('toetused.reports.fields.deadline'), value: formatDate(contract.reportDeadline) },
              ]}
              actions={<ReportButton status={contract.reportStatus} />}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};

interface ReportStatusProps {
  status: ReportStatus;
}

const ReportStatusBadge = ({ status }: Readonly<ReportStatusProps>) => {
  const { t } = useTranslation();

  return <StatusBadge color={STATUS_COLORS[status]}>{t(`toetused.reports.status.${status}`)}</StatusBadge>;
};

const ReportButton = ({ status }: Readonly<ReportStatusProps>) => {
  const { t } = useTranslation();

  return (
    <Button size="small" visualType={status === 'missing' ? 'primary' : 'secondary'}>
      {t(`toetused.reports.action.${status}`)}
    </Button>
  );
};
