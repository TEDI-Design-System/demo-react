import { useSuspenseQuery } from '@tanstack/react-query';
import { Breadcrumbs, Heading, Skeleton, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../navigation/app-link/app-link';
import { AsyncSection } from '../async-section/async-section';
import { useUserId } from '../session/use-user-id';
import { ContactDetails } from './contact-details';
import styles from './my-data-page.module.scss';
import { myDataQueries } from './my-data-queries';
import { PersonalDetails } from './personal-details';
import { RepresentedOrganisations } from './represented-organisations';

export const MyDataPage = () => {
  const { t } = useTranslation();

  return (
    <div className={styles['my-data-page']}>
      <Breadcrumbs variant="short" lg={{ variant: 'long' }}>
        <AppLink to="/toetused/toolaud">{t('toetused.navigation.dashboard')}</AppLink>
        <span aria-current="page">{t('toetused.myDataPage.title')}</span>
      </Breadcrumbs>
      <div className={styles['my-data-page__header']}>
        <Heading element="h1">{t('toetused.myDataPage.title')}</Heading>
        <Text color="secondary">{t('toetused.myDataPage.intro')}</Text>
      </div>
      <AsyncSection fallback={<MyDataSkeleton />} errorTitle={t('toetused.myDataPage.error')}>
        <MyDataContent />
      </AsyncSection>
    </div>
  );
};

const MyDataContent = () => {
  const { data: myData } = useSuspenseQuery(myDataQueries.detail(useUserId()));

  return (
    <div className={styles['my-data-page__cards']}>
      <PersonalDetails myData={myData} />
      <ContactDetails contact={myData.contact} />
      {myData.organisations.length > 0 && (
        <RepresentedOrganisations organisations={myData.organisations} checkedAt={myData.organisationsCheckedAt} />
      )}
    </div>
  );
};

const MyDataSkeleton = () => {
  const { t } = useTranslation();

  return (
    <Skeleton label={t('toetused.myDataPage.loading')} completedLabel={t('toetused.myDataPage.loaded')}>
      <div className={styles['my-data-page__cards']}>
        <Skeleton.Block height={263} />
        <Skeleton.Block height={215} />
      </div>
    </Skeleton>
  );
};
