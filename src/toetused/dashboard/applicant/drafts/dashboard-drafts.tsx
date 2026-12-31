import { useSuspenseQuery } from '@tanstack/react-query';
import { Button, ProgressBar, Separator, StatusBadge, Text } from '@tedi-design-system/react/tedi';
import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../../i18n/use-language';
import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { formatDate } from '../../../format/format';
import { useUserId } from '../../../session/use-user-id';
import { STATUS_COLORS } from '../application-status';
import { DashboardCard } from '../dashboard-card';
import { dashboardQueries } from '../dashboard-queries';
import { MetaLine } from '../meta-line';
import styles from './dashboard-drafts.module.scss';
import { type Draft, draftProgress, selectDrafts } from './select-drafts';

export const DashboardDrafts = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const userId = useUserId();
  const { data: drafts } = useSuspenseQuery({ ...dashboardQueries.applications(userId), select: selectDrafts });

  if (drafts.length === 0) return null;

  return (
    <DashboardCard
      title={t(isMobile ? 'toetused.dashboard.drafts.titleShort' : 'toetused.dashboard.drafts.title')}
      subtitle={isMobile ? undefined : t('toetused.dashboard.drafts.subtitle')}
    >
      <div className={styles['dashboard-drafts']}>
        {drafts.map((draft, index) => (
          <Fragment key={draft.id}>
            {index > 0 && <Separator />}
            <DraftItem draft={draft} isMobile={isMobile} />
          </Fragment>
        ))}
      </div>
    </DashboardCard>
  );
};

interface DraftItemProps {
  draft: Draft;
  isMobile: boolean;
}

const DraftItem = ({ draft: { title, number, serviceId, updatedAt, draft }, isMobile }: Readonly<DraftItemProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <div className={styles['dashboard-drafts__item']}>
      {isMobile ? (
        <div>
          <Text modifiers="bold">{title}</Text>
          <MetaLine items={[t(`toetused.services.${serviceId}.name`), number]} />
        </div>
      ) : (
        <div className={styles['dashboard-drafts__info']}>
          <div className={styles['dashboard-drafts__title']}>
            <Text modifiers="bold">{title}</Text>
            <StatusBadge color={STATUS_COLORS.draft}>{t('toetused.dashboard.status.draft')}</StatusBadge>
          </div>
          <MetaLine
            items={[
              t(`toetused.services.${serviceId}.name`),
              number,
              t('toetused.dashboard.drafts.updated', { date: formatDate(updatedAt, language) }),
            ]}
          />
        </div>
      )}
      <ProgressBar
        className={styles['dashboard-drafts__progress']}
        value={draftProgress(draft)}
        ariaLabel={t('toetused.dashboard.drafts.progress', { title })}
        helper={{ text: t('toetused.dashboard.drafts.step', { step: draft.step, stepCount: draft.stepCount }) }}
      />
      {isMobile ? (
        <Button fullWidth>{t('toetused.dashboard.drafts.continueShort')}</Button>
      ) : (
        <Button iconRight="arrow_forward">{t('toetused.dashboard.drafts.continue')}</Button>
      )}
    </div>
  );
};
