import { EmptyState } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../i18n/use-language';
import { FieldList } from '../field-list/field-list';
import { formatAmount, formatNumber } from '../format/format';
import { TitledCard } from '../titled-card/titled-card';
import type { Organisation } from './organisation-api';

interface GrantOverviewProps {
  overview: Organisation['grantOverview'];
}

export const GrantOverview = ({ overview }: Readonly<GrantOverviewProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <TitledCard title={t('toetused.organisationPage.grantOverview.title')}>
      {overview ? (
        <FieldList
          fields={[
            {
              label: t('toetused.organisationPage.grantOverview.applications'),
              value: formatNumber(overview.applicationCount, language),
            },
            {
              label: t('toetused.organisationPage.grantOverview.approved'),
              value: formatNumber(overview.approvedCount, language),
            },
            {
              label: t('toetused.organisationPage.grantOverview.receivedAmount'),
              value: formatAmount(overview.receivedAmount, language),
            },
            {
              label: t('toetused.organisationPage.grantOverview.missingReports'),
              value: formatNumber(overview.missingReportCount, language),
            },
          ]}
        />
      ) : (
        <EmptyState type="inside">{t('toetused.organisationPage.grantOverview.empty')}</EmptyState>
      )}
    </TitledCard>
  );
};
