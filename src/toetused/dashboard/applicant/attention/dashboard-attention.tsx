import { useSuspenseQuery } from '@tanstack/react-query';
import { Alert, Button } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../../i18n/use-language';
import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { formatDate } from '../../../format/format';
import { useUserId } from '../../../session/use-user-id';
import type { Application } from '../dashboard-api';
import { DashboardCard } from '../dashboard-card';
import { dashboardQueries } from '../dashboard-queries';
import { selectDrafts } from '../drafts/select-drafts';
import styles from './dashboard-attention.module.scss';

const DRAFT_EXPIRY_NOTICE_DAYS = 14;

const selectAttention = (applications: Application[]) => {
  const noticeEnd = dayjs().add(DRAFT_EXPIRY_NOTICE_DAYS, 'day');

  return {
    infoRequests: applications
      .flatMap(({ infoRequest, ...application }) =>
        application.status === 'info-requested' && infoRequest ? [{ ...application, infoRequest }] : [],
      )
      .toSorted((a, b) => dayjs(a.infoRequest.deadline).valueOf() - dayjs(b.infoRequest.deadline).valueOf()),
    expiringDrafts: selectDrafts(applications)
      .filter(
        ({ draft }) =>
          !dayjs(draft.expiresAt).isBefore(dayjs(), 'day') && !dayjs(draft.expiresAt).isAfter(noticeEnd, 'day'),
      )
      .toSorted((a, b) => dayjs(a.draft.expiresAt).valueOf() - dayjs(b.draft.expiresAt).valueOf()),
  };
};

export const DashboardAttention = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const userId = useUserId();
  const {
    data: { infoRequests, expiringDrafts },
  } = useSuspenseQuery({ ...dashboardQueries.applications(userId), select: selectAttention });

  const alerts = [
    ...infoRequests.map(({ id, title, infoRequest }) => (
      <InfoRequestAlert key={id} title={title} date={infoRequest.deadline} isMobile={isMobile} />
    )),
    ...expiringDrafts.map(({ id, title, draft }) => (
      <DraftExpiringAlert key={id} title={title} date={draft.expiresAt} isMobile={isMobile} />
    )),
  ];

  if (alerts.length === 0) return null;

  if (isMobile) return alerts;

  return (
    <DashboardCard
      title={t('toetused.dashboard.attention.title')}
      subtitle={t('toetused.dashboard.attention.count', { count: alerts.length })}
    >
      <div className={styles['dashboard-attention']}>{alerts}</div>
    </DashboardCard>
  );
};

interface AttentionAlertProps {
  title: string;
  date: string;
  isMobile: boolean;
}

const InfoRequestAlert = ({ title, date, isMobile }: Readonly<AttentionAlertProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  if (isMobile) {
    return (
      <Alert
        type="warning"
        role="none"
        title={t('toetused.dashboard.attention.infoRequestShort')}
        action={<Button>{t('toetused.dashboard.attention.answer')}</Button>}
      >
        {t('toetused.dashboard.attention.answerBy', { title, date: formatDate(date, language) })}
      </Alert>
    );
  }

  return (
    <Alert
      type="warning"
      role="none"
      title={t('toetused.dashboard.attention.infoRequest', { title })}
      action={
        <Button visualType="secondary" iconRight="arrow_forward">
          {t('toetused.dashboard.attention.openApplication')}
        </Button>
      }
    />
  );
};

const DraftExpiringAlert = ({ title, date, isMobile }: Readonly<AttentionAlertProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <Alert
      type="info"
      role="none"
      title={t('toetused.dashboard.attention.draftExpiring', { title })}
      action={
        <Button visualType="secondary" iconRight={isMobile ? undefined : 'arrow_forward'}>
          {t('toetused.dashboard.drafts.continue')}
        </Button>
      }
    >
      {t('toetused.dashboard.attention.draftExpiringText', { date: formatDate(date, language) })}
    </Alert>
  );
};
