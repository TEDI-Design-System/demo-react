import { Button, Card, Heading, Text } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './dashboard-card.module.scss';

interface DashboardCardProps {
  title: string;
  subtitle?: ReactNode;
  showAll?: boolean;
  footerAction?: string;
  children: ReactNode;
}

export const DashboardCard = ({ title, subtitle, showAll, footerAction, children }: Readonly<DashboardCardProps>) => {
  const { t } = useTranslation();

  return (
    <Card>
      <Card.Header background="secondary" hasSeparator className={styles['dashboard-card__header']}>
        <div className={styles['dashboard-card__title']}>
          <Heading element="h2" modifiers="h3">
            {title}
          </Heading>
          {subtitle && <Text color="secondary">{subtitle}</Text>}
        </div>
        {showAll && (
          <Button visualType="link" iconRight="arrow_forward" className={styles['dashboard-card__action']}>
            {t('toetused.dashboard.showAll')}
          </Button>
        )}
      </Card.Header>
      <Card.Content>
        {footerAction ? (
          <div className={styles['dashboard-card__content']}>
            {children}
            <div>
              <Button visualType="link">{footerAction}</Button>
            </div>
          </div>
        ) : (
          children
        )}
      </Card.Content>
    </Card>
  );
};
