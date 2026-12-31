import { StatusBadge, type StatusBadgeColor, Text } from '@tedi-design-system/react/tedi';

import { formatDayMonth } from '../format/format';
import styles from './deadline-list.module.scss';

export interface DeadlineItem {
  id: string;
  date: string;
  color: StatusBadgeColor;
  text: string;
}

interface DeadlineListProps {
  deadlines: DeadlineItem[];
  small?: boolean;
}

export const DeadlineList = ({ deadlines, small }: Readonly<DeadlineListProps>) => {
  return (
    <ul className={`${styles['deadline-list']} ${small ? styles['deadline-list--small'] : ''}`}>
      {deadlines.map(({ id, date, color, text }) => (
        <li key={id} className={styles['deadline-list__item']}>
          <StatusBadge color={color}>{formatDayMonth(date)}</StatusBadge>
          <Text element="span" modifiers={small ? 'small' : undefined}>
            {text}
          </Text>
        </li>
      ))}
    </ul>
  );
};
