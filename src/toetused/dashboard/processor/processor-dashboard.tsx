import { useSuspenseQuery } from '@tanstack/react-query';
import { Heading, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../app-shell/use-is-mobile';
import { useUserId } from '../../session/use-user-id';
import { USERS } from '../../session/users';
import layout from '../queue-layout.module.scss';
import { ProcessorActivity } from './processor-activity';
import { ProcessorDeadlines } from './processor-deadlines';
import styles from './processor-layout.module.scss';
import { processorQueries } from './processor-queries';
import { ProcessorQueue } from './processor-queue';
import { ProcessorSummary } from './processor-summary';
import { summarizeQueue } from './queue-status';

export const ProcessorDashboard = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const userId = useUserId();
  const { data: queue } = useSuspenseQuery(processorQueries.queue(userId));
  const summary = summarizeQueue(queue, userId);
  const [firstName] = USERS[userId].name.split(' ');
  const urgent = summary.urgent > 0 ? t('toetused.processorDashboard.leadUrgent', { total: summary.urgent }) : '';

  return (
    <div className={layout['queue-layout']}>
      <div className={layout['queue-layout__heading']}>
        <Heading element="h1">{t('toetused.processorDashboard.title')}</Heading>
        <Text color="secondary" lg={{ modifiers: 'small' }}>
          {isMobile
            ? t('toetused.processorDashboard.leadShort', { count: summary.mine })
            : t('toetused.processorDashboard.lead', { count: summary.mine, firstName, urgent })}
        </Text>
      </div>
      <ProcessorSummary {...summary} />
      <ProcessorQueue />
      {!isMobile && (
        <div className={styles['processor-layout__lower']}>
          <ProcessorDeadlines />
          <ProcessorActivity />
        </div>
      )}
    </div>
  );
};
