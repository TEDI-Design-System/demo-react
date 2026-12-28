import { useSuspenseQuery } from '@tanstack/react-query';
import { Separator, Text } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../../i18n/use-language';
import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { formatDate } from '../../../format/format';
import { useUserId } from '../../../session/use-user-id';
import { DashboardSectionCard } from '../../dashboard-section-card';
import { MetaLine } from '../../meta-line';
import type { UserNotification } from '../dashboard-api';
import { dashboardQueries } from '../dashboard-queries';
import styles from './dashboard-notifications.module.scss';

const LATEST_COUNT = 3;

const selectLatest = (notifications: UserNotification[]) =>
  notifications.toSorted((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf()).slice(0, LATEST_COUNT);

export const DashboardNotifications = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <DashboardSectionCard
      title={t('toetused.dashboard.notifications.title')}
      skeletonHeight={220}
      showAll={!isMobile}
      footerAction={isMobile ? t('toetused.dashboard.notifications.all') : undefined}
    >
      <NotificationList />
    </DashboardSectionCard>
  );
};

const NotificationList = () => {
  const userId = useUserId();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { data: notifications } = useSuspenseQuery({ ...dashboardQueries.notifications(userId), select: selectLatest });

  return (
    <div className={styles['dashboard-notifications']}>
      {notifications.map(({ id, type, applicationNumber, createdAt, actor }, index) => (
        <Fragment key={id}>
          {index > 0 && <Separator />}
          <div className={styles['dashboard-notifications__item']}>
            <Text modifiers="bold">
              {t(`toetused.dashboard.notifications.types.${type}`, { number: applicationNumber })}
            </Text>
            <MetaLine items={actor ? [formatDate(createdAt, language), actor] : [formatDate(createdAt, language)]} />
          </div>
        </Fragment>
      ))}
    </div>
  );
};
