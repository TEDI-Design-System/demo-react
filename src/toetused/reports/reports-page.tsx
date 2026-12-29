import { Breadcrumbs, Heading, Skeleton, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../navigation/app-link/app-link';
import { AsyncSection } from '../async-section/async-section';
import { ReportContracts } from './report-contracts';
import { ReportSteps } from './report-steps';
import styles from './reports-page.module.scss';

export const ReportsPage = () => {
  const { t } = useTranslation();

  return (
    <div className={styles['reports-page']}>
      <Breadcrumbs variant="short" lg={{ variant: 'long' }}>
        <AppLink to="/toetused/toolaud">{t('toetused.navigation.dashboard')}</AppLink>
        <span aria-current="page">{t('toetused.reports.title')}</span>
      </Breadcrumbs>
      <div className={styles['reports-page__header']}>
        <Heading element="h1">{t('toetused.reports.title')}</Heading>
        <Text color="secondary">{t('toetused.reports.intro')}</Text>
      </div>
      <AsyncSection fallback={<ContractsSkeleton />} errorTitle={t('toetused.reports.contracts.error')}>
        <ReportContracts />
      </AsyncSection>
      <ReportSteps />
    </div>
  );
};

const ContractsSkeleton = () => {
  const { t } = useTranslation();

  return (
    <Skeleton label={t('toetused.reports.contracts.loading')} completedLabel={t('toetused.reports.contracts.loaded')}>
      <div className={styles['reports-page__skeleton']}>
        <Skeleton.Block height={84} />
        <Skeleton.Block height={280} />
      </div>
    </Skeleton>
  );
};
