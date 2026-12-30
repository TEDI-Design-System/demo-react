import { Button, EmptyState, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { formatDate, formatTime } from '../format/format';
import { TitledCard } from '../titled-card/titled-card';
import styles from './data-usage.module.scss';
import type { DataView } from './profile-api';

interface DataUsageProps {
  lastView: DataView | null;
}

export const DataUsage = ({ lastView }: Readonly<DataUsageProps>) => {
  const { t } = useTranslation();

  return (
    <TitledCard title={t('toetused.profilePage.dataUsage.title')}>
      {lastView ? (
        <div className={styles['data-usage']}>
          <Text color="secondary">
            {t('toetused.profilePage.dataUsage.lastView', {
              name: lastView.viewerName,
              date: formatDate(lastView.viewedAt),
              time: formatTime(lastView.viewedAt),
              number: lastView.applicationNumber,
            })}
          </Text>
          <Button visualType="secondary">{t('toetused.profilePage.dataUsage.openTracker')}</Button>
        </div>
      ) : (
        <EmptyState type="inside">{t('toetused.profilePage.dataUsage.empty')}</EmptyState>
      )}
    </TitledCard>
  );
};
