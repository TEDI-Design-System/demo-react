import { Button, EmptyState, Pagination, StatusBadge, TableCard } from '@tedi-design-system/react/tedi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../i18n/use-language';
import { formatAmount, formatDate } from '../../format/format';
import { PAGE_SIZES } from '../page-search';
import layout from '../queue-layout.module.scss';
import type { QueueApplication } from './processor-api';
import styles from './queue-cards.module.scss';
import { QueueRowActions } from './queue-row-actions';
import { isCompleted, isUrgent, type QueueTab, STATUS_COLORS } from './queue-status';
import { UrgentDeadlineBadge } from './urgent-deadline-badge';

interface QueueCardsProps {
  applications: QueueApplication[];
  tab: QueueTab;
  isFiltered: boolean;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export const QueueCards = ({
  applications,
  tab,
  isFiltered,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: Readonly<QueueCardsProps>) => {
  const { t } = useTranslation();
  const start = (page - 1) * pageSize;

  if (applications.length === 0) {
    return (
      <div role="status">
        <EmptyState type="inside">
          {t(isFiltered ? 'toetused.processorDashboard.empty.filtered' : `toetused.processorDashboard.empty.${tab}`)}
        </EmptyState>
      </div>
    );
  }

  return (
    <>
      <ul className={layout['queue-layout__cards']}>
        {applications.slice(start, start + pageSize).map((application, index) => (
          <li key={application.id}>
            <QueueCard application={application} defaultOpen={index === 0} />
          </li>
        ))}
      </ul>
      <Pagination
        page={page}
        pageCount={Math.ceil(applications.length / pageSize)}
        onPageChange={onPageChange}
        totalItems={applications.length}
        pageSize={pageSize}
        pageSizeOptions={PAGE_SIZES}
        onPageSizeChange={onPageSizeChange}
      />
    </>
  );
};

interface QueueCardProps {
  application: QueueApplication;
  defaultOpen: boolean;
}

const QueueCard = ({ application, defaultOpen }: Readonly<QueueCardProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const { number, applicant, title, requestedAmount, deadline, status } = application;
  const statusLabel = t(`toetused.processorDashboard.status.${status}`);

  return (
    <TableCard
      title={applicant.name}
      titleElement="h2"
      subtitle={isOpen ? number : `${number}, ${statusLabel}`}
      collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      layout="vertical"
      rowGap="var(--layout-grid-gutters-08)"
      rows={[
        { label: <StatusBadge color={STATUS_COLORS[status]}>{statusLabel}</StatusBadge>, value: null },
        { label: t('toetused.processorDashboard.fields.project'), value: title },
        { label: t('toetused.processorDashboard.fields.amount'), value: formatAmount(requestedAmount, language) },
        {
          label: t('toetused.processorDashboard.fields.deadline'),
          value: (
            <div className={styles['queue-cards__deadline']}>
              {formatDate(deadline, language)}
              {isUrgent(application) && (
                <UrgentDeadlineBadge application={application}>
                  {t('toetused.processorDashboard.urgent.badge')}
                </UrgentDeadlineBadge>
              )}
            </div>
          ),
        },
      ]}
      actions={
        isOpen && (
          <div className={styles['queue-cards__actions']}>
            <QueueRowActions status={status} />
            {!isCompleted(application) && (
              <Button size="small" visualType="secondary">
                {t('toetused.processorDashboard.menu.reassign')}
              </Button>
            )}
          </div>
        )
      }
    />
  );
};
