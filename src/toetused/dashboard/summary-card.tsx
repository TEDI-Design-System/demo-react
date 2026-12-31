import { Card, StatusBadge, type StatusBadgeColor, Text } from '@tedi-design-system/react/tedi';

import styles from './summary-card.module.scss';

interface SummaryCardProps {
  count: number;
  label: string;
  badge?: { color: StatusBadgeColor; text: string };
}

export const SummaryCard = ({ count, label, badge }: Readonly<SummaryCardProps>) => (
  <li>
    <Card className={styles['summary-card']}>
      <Card.Content className={styles['summary-card__content']}>
        <Text element="span" modifiers="h2">
          {count}
        </Text>
        <Text element="span" color="secondary" lg={{ modifiers: 'small' }} className={styles['summary-card__label']}>
          {label}
        </Text>
        {badge && <StatusBadge color={badge.color}>{badge.text}</StatusBadge>}
      </Card.Content>
    </Card>
  </li>
);
