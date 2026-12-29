import { Card, Heading, Text } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';

import { useIsMobile } from '../app-shell/use-is-mobile';
import styles from './dashboard-card.module.scss';

interface DashboardCardProps {
  title: string;
  subtitle?: ReactNode;
  action?: ReactNode;
  small?: boolean;
  children: ReactNode;
}

const SMALL_HEADER_PADDING = { vertical: 0.75, horizontal: 1 } as const;

export const DashboardCard = ({ title, subtitle, action, small, children }: Readonly<DashboardCardProps>) => {
  const isMobile = useIsMobile();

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
          {action && !isMobile && <div className={styles['dashboard-card__action']}>{action}</div>}
        </div>
        {subtitle && (
          <Text color="secondary" modifiers={small ? 'small' : undefined}>
            {subtitle}
          </Text>
        )}
      </Card.Header>
      <Card.Content padding={small ? 0.75 : undefined}>
        {action && isMobile ? (
          <div className={styles['dashboard-card__content']}>
            {children}
            <div>{action}</div>
          </div>
        ) : (
          children
        )}
      </Card.Content>
    </Card>
  );
};
