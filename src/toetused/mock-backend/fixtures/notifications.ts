import type { UserNotification } from '../../dashboard/dashboard-api';
import { fromToday } from './from-today';

export const NOTIFICATIONS = [
  {
    id: 'notification-1',
    userId: 'mari',
    applicationId: 'app-0142',
    type: 'review-started',
    createdAt: fromToday(-4, '09:05'),
    actor: 'Jaan Tamm',
  },
  {
    id: 'notification-2',
    userId: 'mari',
    applicationId: 'app-0098',
    type: 'info-requested',
    createdAt: fromToday(-13, '15:20'),
    actor: 'Jaan Tamm',
  },
  {
    id: 'notification-3',
    userId: 'mari',
    applicationId: 'app-0311',
    type: 'decision',
    createdAt: fromToday(-569, '10:00'),
  },
  {
    id: 'notification-4',
    userId: 'mari',
    applicationId: 'app-0199',
    type: 'decision',
    createdAt: fromToday(-608, '14:00'),
  },
] satisfies UserNotification[];
