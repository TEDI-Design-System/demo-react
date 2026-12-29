import { useSuspenseQuery } from '@tanstack/react-query';
import { Button, Card, Heading, Icon, StatusBadge, Table, type TableProps, Text } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../../i18n/use-language';
import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { formatAmount, formatDate } from '../../../format/format';
import { useUserId } from '../../../session/use-user-id';
import { TitledCard } from '../../../titled-card/titled-card';
import { MetaLine } from '../../meta-line';
import { isCompleted, isInReview, STATUS_COLORS } from '../application-status';
import type { Application } from '../dashboard-api';
import { dashboardQueries } from '../dashboard-queries';
import styles from './dashboard-applications.module.scss';

const LATEST_COUNT = 5;

const submittedTime = ({ submittedAt }: Application) => (submittedAt ? dayjs(submittedAt).valueOf() : 0);

const newestSubmittedFirst = (a: Application, b: Application) => submittedTime(b) - submittedTime(a);

const getRowId = ({ id }: Application) => id;

const columnProps = (columnId: string) =>
  columnId === 'action' ? { className: styles['dashboard-applications__action'] } : undefined;

const selectSubmitted = (applications: Application[]) => {
  const submitted = applications.filter(({ status }) => status !== 'draft');

  return {
    latest: submitted.toSorted(newestSubmittedFirst).slice(0, LATEST_COUNT),
    inReview: submitted.filter(isInReview).length,
    completed: submitted.filter(isCompleted).length,
  };
};

const selectInReview = (applications: Application[]) => applications.filter(isInReview).toSorted(newestSubmittedFirst);

export const DashboardApplications = () => {
  const isMobile = useIsMobile();

  return isMobile ? <InReviewCards /> : <ApplicationTable />;
};

const ApplicationTable = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const userId = useUserId();
  const { data } = useSuspenseQuery({ ...dashboardQueries.applications(userId), select: selectSubmitted });

  const columns: TableProps<Application>['columns'] = [
    {
      id: 'application',
      size: 500,
      header: t('toetused.dashboard.applications.application'),
      meta: { rowHeader: true },
      cell: ({ row: { original } }) => (
        <>
          <Text>{original.title}</Text>
          <MetaLine
            modifiers="small"
            items={[
              original.number,
              original.amount === undefined
                ? t('toetused.dashboard.applications.permit')
                : formatAmount(original.amount, language),
            ]}
          />
        </>
      ),
    },
    {
      id: 'submittedAt',
      size: 150,
      header: t('toetused.dashboard.applications.submitted'),
      cell: ({ row: { original } }) => (original.submittedAt ? formatDate(original.submittedAt) : null),
    },
    {
      id: 'status',
      size: 200,
      header: t('toetused.dashboard.applications.status'),
      cell: ({ row: { original } }) => (
        <StatusBadge color={STATUS_COLORS[original.status]}>
          {t(`toetused.dashboard.status.${original.status}`)}
        </StatusBadge>
      ),
    },
    {
      id: 'action',
      size: 140,
      header: () => <span className="visually-hidden">{t('toetused.dashboard.applications.action')}</span>,
      cell: ({ row: { original } }) =>
        original.status === 'info-requested' ? (
          <Button size="small">{t('toetused.dashboard.applications.answer')}</Button>
        ) : (
          <Button size="small" visualType="secondary">
            {t('toetused.dashboard.applications.open')}
          </Button>
        ),
    },
  ];

  return (
    <TitledCard
      title={t('toetused.dashboard.applications.title')}
      subtitle={t('toetused.dashboard.applications.subtitle', { inReview: data.inReview, completed: data.completed })}
      action={
        <Button visualType="link" iconRight="arrow_forward">
          {t('toetused.dashboard.showAll')}
        </Button>
      }
    >
      <Table data={data.latest} columns={columns} getRowId={getRowId} columnProps={columnProps} borderless />
    </TitledCard>
  );
};

const InReviewCards = () => {
  const { t } = useTranslation();
  const userId = useUserId();
  const { data: applications } = useSuspenseQuery({
    ...dashboardQueries.applications(userId),
    select: selectInReview,
  });

  if (applications.length === 0) return null;

  return (
    <section className={styles['dashboard-applications__in-review']}>
      <Heading element="h2" modifiers="h3">
        {t('toetused.dashboard.applications.title')}
      </Heading>
      <ul className={styles['dashboard-applications__list']}>
        {applications.map(({ id, title, number, status }) => (
          <li key={id}>
            <Card>
              <Card.Content className={styles['dashboard-applications__card']}>
                <div className={styles['dashboard-applications__info']}>
                  <Text modifiers="bold">{title}</Text>
                  <Text modifiers="small" color="secondary">
                    {number}
                  </Text>
                  <StatusBadge color={STATUS_COLORS[status]}>{t(`toetused.dashboard.status.${status}`)}</StatusBadge>
                </div>
                <Icon name="arrow_forward" size={18} color="brand" />
              </Card.Content>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
};
