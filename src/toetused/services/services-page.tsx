import { useSuspenseQuery } from '@tanstack/react-query';
import { Breadcrumbs, EmptyState, Heading, Search, Text } from '@tedi-design-system/react/tedi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../navigation/app-link/app-link';
import { useIsMobile } from '../app-shell/use-is-mobile';
import { AsyncSection } from '../async-section/async-section';
import { ServiceGrid } from './service-grid';
import { ServiceGridSkeleton } from './service-grid-skeleton';
import { serviceQueries } from './service-queries';
import styles from './services-page.module.scss';

export const ServicesPage = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const [searchText, setSearchText] = useState('');

  return (
    <div className={styles['services-page']}>
      <Breadcrumbs variant="short" lg={{ variant: 'long' }}>
        <AppLink to="/toetused/toolaud">{t('toetused.navigation.dashboard')}</AppLink>
        <span aria-current="page">{t('toetused.servicesPage.title')}</span>
      </Breadcrumbs>
      <div className={styles['services-page__header']}>
        <Heading element="h1">{t('toetused.servicesPage.title')}</Heading>
        <Text color="secondary">{t(`toetused.servicesPage.${isMobile ? 'short.intro' : 'intro'}`)}</Text>
      </div>
      <div className={styles['services-page__search']}>
        <Search
          id="service-search"
          label={t('toetused.servicesPage.search')}
          hideLabel={!isMobile}
          placeholder={isMobile ? undefined : t('toetused.servicesPage.search')}
          size={isMobile ? 'default' : 'large'}
          value={searchText}
          onChange={setSearchText}
        />
      </div>
      <AsyncSection fallback={<ServiceGridSkeleton />} errorTitle={t('toetused.dashboard.servicesError')}>
        <Services searchText={searchText} />
      </AsyncSection>
    </div>
  );
};

interface ServicesProps {
  searchText: string;
}

const Services = ({ searchText }: Readonly<ServicesProps>) => {
  const { t } = useTranslation();
  const { data: services } = useSuspenseQuery(serviceQueries.list());

  const query = searchText.trim().toLowerCase();
  const shown = services.filter(({ id }) =>
    [t(`toetused.services.${id}.name`), t(`toetused.services.${id}.description`)].some((text) =>
      text.toLowerCase().includes(query),
    ),
  );

  return (
    <div>
      <div role="status">{shown.length === 0 && <EmptyState>{t('toetused.servicesPage.noResults')}</EmptyState>}</div>
      <ServiceGrid services={shown} />
    </div>
  );
};
