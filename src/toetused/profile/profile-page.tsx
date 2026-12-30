import { useSuspenseQuery } from '@tanstack/react-query';
import { Breadcrumbs, Heading, Skeleton, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../navigation/app-link/app-link';
import { useIsTwoColumn } from '../app-shell/use-is-two-column';
import { AsyncSection } from '../async-section/async-section';
import { useUserId } from '../session/use-user-id';
import { USERS } from '../session/users';
import { ContactDetails } from './contact-details';
import { DataUsage } from './data-usage';
import { NotificationSettingsCard } from './notification-settings';
import { PersonalDetails } from './personal-details';
import styles from './profile-page.module.scss';
import { profileQueries } from './profile-queries';
import { RepresentedOrganisations } from './represented-organisations';

export const ProfilePage = () => {
  const { t } = useTranslation();
  const isApplicant = USERS[useUserId()].roleId === 'applicant';

  return (
    <div className={styles['profile-page']}>
      <Breadcrumbs variant="short" lg={{ variant: 'long' }}>
        <AppLink to="/toetused/toolaud">{t('toetused.navigation.dashboard')}</AppLink>
        <span aria-current="page">{t('toetused.profilePage.title')}</span>
      </Breadcrumbs>
      <div className={styles['profile-page__header']}>
        <Heading element="h1">{t('toetused.profilePage.title')}</Heading>
        <Text color="secondary">
          {t(isApplicant ? 'toetused.profilePage.intro' : 'toetused.profilePage.introWithoutNotifications')}
        </Text>
      </div>
      <AsyncSection
        fallback={<ProfileSkeleton hasNotifications={isApplicant} />}
        errorTitle={t('toetused.profilePage.error')}
      >
        <ProfileContent />
      </AsyncSection>
    </div>
  );
};

const ProfileContent = () => {
  const { data: profile } = useSuspenseQuery(profileQueries.detail(useUserId()));
  const isTwoColumn = useIsTwoColumn();
  const notifications = profile.notifications && <NotificationSettingsCard notifications={profile.notifications} />;

  return (
    <div className={styles['profile-page__columns']}>
      <div className={styles['profile-page__column']}>
        <PersonalDetails profile={profile} />
        <ContactDetails profile={profile} />
        {!isTwoColumn && notifications}
        {profile.organisations.length > 0 && (
          <RepresentedOrganisations organisations={profile.organisations} checkedAt={profile.organisationsCheckedAt} />
        )}
      </div>
      <div className={styles['profile-page__column']}>
        {isTwoColumn && notifications}
        <DataUsage lastView={profile.lastView} />
      </div>
    </div>
  );
};

interface ProfileSkeletonProps {
  hasNotifications: boolean;
}

const ProfileSkeleton = ({ hasNotifications }: Readonly<ProfileSkeletonProps>) => {
  const { t } = useTranslation();
  const isTwoColumn = useIsTwoColumn();
  const notifications = hasNotifications && <Skeleton.Block height={385} />;

  return (
    <Skeleton label={t('toetused.profilePage.loading')} completedLabel={t('toetused.profilePage.loaded')}>
      <div className={styles['profile-page__columns']}>
        <div className={styles['profile-page__column']}>
          <Skeleton.Block height={263} />
          <Skeleton.Block height={215} />
          {!isTwoColumn && notifications}
        </div>
        <div className={styles['profile-page__column']}>
          {isTwoColumn && notifications}
          <Skeleton.Block height={203} />
        </div>
      </div>
    </Skeleton>
  );
};
