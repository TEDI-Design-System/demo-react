import { useSuspenseQuery } from '@tanstack/react-query';
import { Breadcrumbs, Heading, Text } from '@tedi-design-system/react/tedi';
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
      <AsyncSection fallback={<ServiceGridSkeleton />} errorTitle={t('toetused.dashboard.servicesError')}>
        <Services />
      </AsyncSection>
    </div>
  );
};

const Services = () => {
  const { data: services } = useSuspenseQuery(serviceQueries.list());

  return <ServiceGrid services={services} />;
};
