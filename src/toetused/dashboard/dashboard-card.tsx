import { Button, Card, Heading, Text } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './dashboard-card.module.scss';

interface DashboardCardProps {
  title: string;
  subtitle?: ReactNode;
  showAll?: boolean;
  footerAction?: string;
  small?: boolean;
  children: ReactNode;
}

const SMALL_HEADER_PADDING = { vertical: 0.75, horizontal: 1 } as const;

export const DashboardCard = ({
  title,
  subtitle,
  showAll,
  footerAction,
  small,
  children,
}: Readonly<DashboardCardProps>) => {
  const { t } = useTranslation();

  return (
    <Card>
      <Card.Header
        background="secondary"
        hasSeparator
        padding={small ? SMALL_HEADER_PADDING : undefined}
        className={styles['dashboard-card__header']}
      >
        <div className={styles['dashboard-card__title']}>
          <Heading element="h2" modifiers={small ? 'h4' : 'h3'}>
            {title}
          </Heading>
          {subtitle && (
            <Text color="secondary" modifiers={small ? 'small' : undefined}>
              {subtitle}
            </Text>
          )}
        </div>
        {showAll && (
          <Button visualType="link" iconRight="arrow_forward" className={styles['dashboard-card__action']}>
            {t('toetused.dashboard.showAll')}
          </Button>
        )}
      </Card.Header>
      <Card.Content padding={small ? 0.75 : undefined}>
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
