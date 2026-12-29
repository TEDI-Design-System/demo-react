import { useSuspenseQuery } from '@tanstack/react-query';
import { Breadcrumbs, Heading, Skeleton, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../navigation/app-link/app-link';
import { AsyncSection } from '../async-section/async-section';
import { useUserId } from '../session/use-user-id';
import { GrantOverview } from './grant-overview';
import { OrganisationDetails } from './organisation-details';
import styles from './organisation-page.module.scss';
import { organisationQueries } from './organisation-queries';
import { Representatives } from './representatives';

export const OrganisationPage = () => {
  const { t } = useTranslation();

  return (
    <div className={styles['organisation-page']}>
      <Breadcrumbs variant="short" lg={{ variant: 'long' }}>
        <AppLink to="/toetused/toolaud">{t('toetused.navigation.dashboard')}</AppLink>
        <span aria-current="page">{t('toetused.organisationPage.title')}</span>
      </Breadcrumbs>
      <div className={styles['organisation-page__header']}>
        <Heading element="h1">{t('toetused.organisationPage.title')}</Heading>
        <Text color="secondary">{t('toetused.organisationPage.intro')}</Text>
      </div>
      <AsyncSection fallback={<OrganisationSkeleton />} errorTitle={t('toetused.organisationPage.error')}>
        <OrganisationContent />
      </AsyncSection>
    </div>
  );
};

const OrganisationContent = () => {
  const { data: organisation } = useSuspenseQuery(organisationQueries.detail(useUserId()));

  return (
    <div className={styles['organisation-page__columns']}>
      <OrganisationDetails organisation={organisation} />
      <Representatives representatives={organisation.representatives} />
      <div className={styles['organisation-page__side']}>
        <GrantOverview overview={organisation.grantOverview} />
      </div>
    </div>
  );
};

const OrganisationSkeleton = () => {
  const { t } = useTranslation();

  return (
    <Skeleton label={t('toetused.organisationPage.loading')} completedLabel={t('toetused.organisationPage.loaded')}>
      <div className={styles['organisation-page__columns']}>
        <Skeleton.Block height={234} />
        <Skeleton.Block height={408} />
        <div className={styles['organisation-page__side']}>
          <Skeleton.Block height={210} />
        </div>
      </div>
    </Skeleton>
  );
};
