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
import styles from './my-data-page.module.scss';
import { myDataQueries } from './my-data-queries';
import { NotificationSettingsCard } from './notification-settings';
import { PersonalDetails } from './personal-details';
import { RepresentedOrganisations } from './represented-organisations';

export const MyDataPage = () => {
  const { t } = useTranslation();
  const isApplicant = USERS[useUserId()].roleId === 'applicant';

  return (
    <div className={styles['my-data-page']}>
      <Breadcrumbs variant="short" lg={{ variant: 'long' }}>
        <AppLink to="/toetused/toolaud">{t('toetused.navigation.dashboard')}</AppLink>
        <span aria-current="page">{t('toetused.myDataPage.title')}</span>
      </Breadcrumbs>
      <div className={styles['my-data-page__header']}>
        <Heading element="h1">{t('toetused.myDataPage.title')}</Heading>
        <Text color="secondary">
          {t(isApplicant ? 'toetused.myDataPage.intro' : 'toetused.myDataPage.introWithoutNotifications')}
        </Text>
      </div>
      <AsyncSection
        fallback={<MyDataSkeleton hasNotifications={isApplicant} />}
        errorTitle={t('toetused.myDataPage.error')}
      >
        <MyDataContent />
      </AsyncSection>
    </div>
  );
};

const MyDataContent = () => {
  const { data: myData } = useSuspenseQuery(myDataQueries.detail(useUserId()));
  const isTwoColumn = useIsTwoColumn();
  const notifications = myData.notifications && <NotificationSettingsCard notifications={myData.notifications} />;

  return (
    <div className={styles['my-data-page__columns']}>
      <div className={styles['my-data-page__column']}>
        <PersonalDetails myData={myData} />
        <ContactDetails contact={myData.contact} />
        {!isTwoColumn && notifications}
        {myData.organisations.length > 0 && (
          <RepresentedOrganisations organisations={myData.organisations} checkedAt={myData.organisationsCheckedAt} />
        )}
      </div>
      <div className={styles['my-data-page__column']}>
        {isTwoColumn && notifications}
        <DataUsage lastView={myData.lastView} />
      </div>
    </div>
  );
};

interface MyDataSkeletonProps {
  hasNotifications: boolean;
}

const MyDataSkeleton = ({ hasNotifications }: Readonly<MyDataSkeletonProps>) => {
  const { t } = useTranslation();
  const isTwoColumn = useIsTwoColumn();
  const notifications = hasNotifications && <Skeleton.Block height={385} />;

  return (
    <Skeleton label={t('toetused.myDataPage.loading')} completedLabel={t('toetused.myDataPage.loaded')}>
      <div className={styles['my-data-page__columns']}>
        <div className={styles['my-data-page__column']}>
          <Skeleton.Block height={263} />
          <Skeleton.Block height={215} />
          {!isTwoColumn && notifications}
        </div>
        <div className={styles['my-data-page__column']}>
          {isTwoColumn && notifications}
          <Skeleton.Block height={203} />
        </div>
      </div>
    </Skeleton>
  );
};
