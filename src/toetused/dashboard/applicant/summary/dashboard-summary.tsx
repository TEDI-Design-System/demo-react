import { useSuspenseQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../../i18n/use-language';
import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { useUserId } from '../../../session/use-user-id';
import { isInReview } from '../application-status';
import type { Application } from '../dashboard-api';
import { dashboardQueries } from '../dashboard-queries';

const selectSummary = (applications: Application[]) => ({
  drafts: applications.filter(({ status }) => status === 'draft').length,
  inReview: applications.filter(isInReview).length,
  questions: applications.filter(({ status }) => status === 'info-requested').length,
});

export const DashboardSummary = () => {
  const userId = useUserId();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isMobile = useIsMobile();
  const { data: summary } = useSuspenseQuery({ ...dashboardQueries.applications(userId), select: selectSummary });
  const keys = isMobile ? 'toetused.dashboard.summary.short' : 'toetused.dashboard.summary';

  const parts = [
    summary.drafts > 0 && t(`${keys}.drafts`, { count: summary.drafts }),
    summary.inReview > 0 && t(`${keys}.inReview`, { count: summary.inReview }),
    summary.questions > 0 && t(`${keys}.questions`, { count: summary.questions }),
  ].filter((part) => part !== false);

  if (parts.length === 0) return t('toetused.dashboard.summary.none');

  const items = new Intl.ListFormat(language, isMobile ? { type: 'unit', style: 'short' } : { type: 'conjunction' });

  return t(`${keys}.text`, { items: items.format(parts) });
};
