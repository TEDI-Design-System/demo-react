import type { UserNotification } from '../../dashboard/applicant/dashboard-api';
import { fromToday } from './from-today';
import { PROCESSORS } from './processing';

export const NOTIFICATIONS = [
  {
    id: 'notification-1',
    userId: 'mari',
    applicationId: 'app-0142',
    applicationNumber: 'T-2026-0142',
    type: 'review-started',
    createdAt: fromToday(-4, '09:05'),
    actor: PROCESSORS.kaarel.name,
  },
  {
    id: 'notification-2',
    userId: 'mari',
    applicationId: 'app-0098',
    applicationNumber: 'T-2026-0098',
    type: 'info-requested',
    createdAt: fromToday(-13, '15:20'),
    actor: PROCESSORS.kaarel.name,
  },
  {
    id: 'notification-3',
    userId: 'mari',
    applicationId: 'app-0311',
    applicationNumber: 'T-2025-0311',
    type: 'decision-approved',
    createdAt: fromToday(-569, '10:00'),
  },
  {
    id: 'notification-4',
    userId: 'mari',
    applicationId: 'app-0199',
    applicationNumber: 'T-2025-0199',
    type: 'decision-rejected',
    createdAt: fromToday(-608, '14:00'),
  },
] satisfies UserNotification[];
