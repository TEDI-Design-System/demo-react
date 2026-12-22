import { useSuspenseQuery } from '@tanstack/react-query';
import { Card, StatusBadge, Text } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../app-shell/use-is-mobile';
import { useUserId } from '../../session/use-user-id';
import { STATUS_COLORS } from './decision-status';
import type { Decision, DecisionStatus } from './signer-api';
import layout from './signer-layout.module.scss';
import { signerQueries } from './signer-queries';
import styles from './signer-summary.module.scss';

const MONTHS = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
] as const;

const selectSummary = (decisions: Decision[]) => {
  const signed = decisions.filter(({ status }) => status === 'signed');

  return {
    pending: decisions.filter(({ status }) => status === 'pending').length,
    signed: signed.length,
    signedThisMonth: signed.filter(({ signedAt }) => dayjs(signedAt).isSame(dayjs(), 'month')).length,
    returned: decisions.filter(({ status }) => status === 'returned').length,
  };
};

export const SignerSummary = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const userId = useUserId();
  const { data: summary } = useSuspenseQuery({ ...signerQueries.decisions(userId), select: selectSummary });

  if (isMobile) {
    return (
      <ul className={layout['signer-layout__summary']}>
        <SummaryCard count={summary.pending} label={t('toetused.signerDashboard.summary.pending')} />
        <SummaryCard count={summary.signed} label={t('toetused.signerDashboard.summary.signed')} />
      </ul>
    );
  }

  const month = t(`toetused.signerDashboard.months.${MONTHS[dayjs().month()]}`);

  return (
    <ul className={layout['signer-layout__summary']}>
      <SummaryCard
        count={summary.pending}
        label={t('toetused.signerDashboard.summary.pending')}
        badge={{ status: 'pending', text: t('toetused.signerDashboard.summary.pendingBadge') }}
      />
      <SummaryCard
        count={summary.signedThisMonth}
        label={t('toetused.signerDashboard.summary.signedInMonth', { month })}
      />
      <SummaryCard
        count={summary.returned}
        label={t('toetused.signerDashboard.summary.returned')}
        badge={{ status: 'returned', text: t('toetused.signerDashboard.summary.returnedBadge') }}
      />
    </ul>
  );
};

interface SummaryCardProps {
  count: number;
  label: string;
  badge?: { status: DecisionStatus; text: string };
}

const SummaryCard = ({ count, label, badge }: Readonly<SummaryCardProps>) => (
  <li>
    <Card className={styles['summary-card']}>
      <Card.Content className={styles['summary-card__content']}>
        <Text element="span" modifiers="h2">
          {count}
        </Text>
        <Text element="span" color="secondary" lg={{ modifiers: 'small' }} className={styles['summary-card__label']}>
          {label}
        </Text>
        {badge && <StatusBadge color={STATUS_COLORS[badge.status]}>{badge.text}</StatusBadge>}
      </Card.Content>
    </Card>
  </li>
);
