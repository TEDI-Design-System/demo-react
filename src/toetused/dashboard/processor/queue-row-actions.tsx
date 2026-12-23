import { Button } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import type { ProcessingStatus } from './processor-api';

const MAIN_ACTIONS = {
  new: 'take',
  'in-progress': 'process',
  'info-requested': 'open',
  signing: 'open',
  approved: 'open',
  rejected: 'open',
} as const satisfies Record<ProcessingStatus, string>;

interface QueueRowActionsProps {
  status: ProcessingStatus;
}

export const QueueRowActions = ({ status }: Readonly<QueueRowActionsProps>) => {
  const { t } = useTranslation();
  const action = MAIN_ACTIONS[status];

  return (
    <Button size="small" visualType={action === 'process' ? 'primary' : 'secondary'}>
      {t(`toetused.processorDashboard.actions.${action}`)}
    </Button>
  );
};
