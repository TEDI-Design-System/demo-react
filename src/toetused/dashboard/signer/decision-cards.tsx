import { Button, EmptyState, Pagination, StatusBadge, TableCard } from '@tedi-design-system/react/tedi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../i18n/use-language';
import { formatAmount } from '../../format/format';
import { PAGE_SIZES } from '../page-search';
import layout from '../queue-layout.module.scss';
import { STATUS_COLORS } from './decision-status';
import type { Decision, DecisionStatus } from './signer-api';

interface DecisionCardsProps {
  decisions: Decision[];
  status: DecisionStatus;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export const DecisionCards = ({
  decisions,
  status,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: Readonly<DecisionCardsProps>) => {
  const { t } = useTranslation();
  const start = (page - 1) * pageSize;

  if (decisions.length === 0) {
    return <EmptyState type="inside">{t(`toetused.signerDashboard.empty.${status}`)}</EmptyState>;
  }

  return (
    <>
      <ul className={layout['queue-layout__cards']}>
        {decisions.slice(start, start + pageSize).map((decision, index) => (
          <li key={decision.id}>
            <DecisionCard decision={decision} defaultOpen={index === 0} />
          </li>
        ))}
      </ul>
      {status === 'pending' && (
        <Button fullWidth>{t('toetused.signerDashboard.signAll', { total: decisions.length })}</Button>
      )}
      <Pagination
        page={page}
        pageCount={Math.ceil(decisions.length / pageSize)}
        onPageChange={onPageChange}
        totalItems={decisions.length}
        pageSize={pageSize}
        pageSizeOptions={PAGE_SIZES}
        onPageSizeChange={onPageSizeChange}
      />
    </>
  );
};

interface DecisionCardProps {
  decision: Decision;
  defaultOpen: boolean;
}

const DecisionCard = ({ decision, defaultOpen }: Readonly<DecisionCardProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const { number, status, projectTitle, allocatedAmount, processor } = decision;
  const outcome = t(`toetused.signerDashboard.outcome.${decision.outcome}`);

  return (
    <TableCard
      title={projectTitle}
      titleElement="h2"
      subtitle={isOpen ? number : `${number}, ${outcome}`}
      collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      layout="vertical"
      rowGap="var(--layout-grid-gutters-08)"
      rows={[
        {
          label: (
            <StatusBadge color={STATUS_COLORS[status]}>{t(`toetused.signerDashboard.status.${status}`)}</StatusBadge>
          ),
          value: null,
        },
        { label: t('toetused.signerDashboard.fields.outcome'), value: outcome },
        { label: t('toetused.signerDashboard.fields.amount'), value: formatAmount(allocatedAmount, language) },
        { label: t('toetused.signerDashboard.fields.processor'), value: processor },
      ]}
      actions={
        isOpen && (
          <>
            {status === 'pending' && <Button size="small">{t('toetused.signerDashboard.sign')}</Button>}
            <Button size="small" visualType="secondary">
              {t('toetused.signerDashboard.open')}
            </Button>
          </>
        )
      }
    />
  );
};
