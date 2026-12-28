import { StatusBadge, type StatusBadgeColor, Text } from '@tedi-design-system/react/tedi';

import { useLanguage } from '../../i18n/use-language';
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
}

export const DeadlineList = ({ deadlines }: Readonly<DeadlineListProps>) => {
  const { language } = useLanguage();

  return (
    <ul className={styles['deadline-list']}>
      {deadlines.map(({ id, date, color, text }) => (
        <li key={id} className={styles['deadline-list__item']}>
          <StatusBadge color={color}>{formatDayMonth(date, language)}</StatusBadge>
          <Text element="span">{text}</Text>
        </li>
      ))}
    </ul>
  );
};
