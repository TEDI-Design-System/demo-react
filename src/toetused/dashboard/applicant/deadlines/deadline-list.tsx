import { StatusBadge, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../../i18n/use-language';
import { formatDayMonth } from '../../../format/format';
import type { Deadline } from '../dashboard-api';
import styles from './deadline-list.module.scss';

export const needsAction = ({ kind }: Deadline) => kind === 'answer' || kind === 'draft-expires' || kind === 'report';

interface DeadlineListProps {
  deadlines: Deadline[];
}

export const DeadlineList = ({ deadlines }: Readonly<DeadlineListProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const text = (deadline: Deadline) =>
    deadline.kind === 'round-closes'
      ? t('toetused.dashboard.deadlines.kinds.round-closes', {
          title: t(`toetused.services.${deadline.serviceId}.name`),
        })
      : t(`toetused.dashboard.deadlines.kinds.${deadline.kind}`, { title: deadline.applicationTitle });

  return (
    <ul className={styles['deadline-list']}>
      {deadlines.map((deadline) => (
        <li key={deadline.id} className={styles['deadline-list__item']}>
          <StatusBadge color={needsAction(deadline) ? 'warning' : 'neutral'}>
            {formatDayMonth(deadline.date, language)}
          </StatusBadge>
          <Text element="span">{text(deadline)}</Text>
        </li>
      ))}
    </ul>
  );
};
