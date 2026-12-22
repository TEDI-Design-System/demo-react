import { useSuspenseQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../app-shell/use-is-mobile';
import { useUserId } from '../../session/use-user-id';
import layout from '../queue-layout.module.scss';
import { SummaryCard } from '../summary-card';
import { STATUS_COLORS } from './decision-status';
import type { Decision } from './signer-api';
import { signerQueries } from './signer-queries';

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
      <ul className={layout['queue-layout__summary']}>
        <SummaryCard count={summary.pending} label={t('toetused.signerDashboard.summary.pending')} />
        <SummaryCard count={summary.signed} label={t('toetused.signerDashboard.summary.signed')} />
      </ul>
    );
  }

  const month = t(`toetused.signerDashboard.months.${MONTHS[dayjs().month()]}`);

  return (
    <ul className={`${layout['queue-layout__summary']} ${layout['queue-layout__summary--three-columns']}`}>
      <SummaryCard
        count={summary.pending}
        label={t('toetused.signerDashboard.summary.pending')}
        badge={{ color: STATUS_COLORS.pending, text: t('toetused.signerDashboard.summary.pendingBadge') }}
      />
      <SummaryCard
        count={summary.signedThisMonth}
        label={t('toetused.signerDashboard.summary.signedInMonth', { month })}
      />
      <SummaryCard
        count={summary.returned}
        label={t('toetused.signerDashboard.summary.returned')}
        badge={{ color: STATUS_COLORS.returned, text: t('toetused.signerDashboard.summary.returnedBadge') }}
      />
    </ul>
  );
};
