import type { ActivityEvent } from '../../dashboard/dashboard-api';
import { fromToday } from './from-today';

export const ACTIVITY = [
  {
    id: 'activity-1',
    userId: 'mari',
    applicationId: 'app-0098',
    type: 'info-answered',
    occurredAt: fromToday(-1, '10:12'),
  },
  {
    id: 'activity-2',
    userId: 'mari',
    applicationId: 'app-0142',
    type: 'review-started',
    occurredAt: fromToday(-4, '09:05'),
    actor: 'Jaan Tamm',
  },
  {
    id: 'activity-3',
    userId: 'mari',
    applicationId: 'app-0142',
    type: 'submitted',
    occurredAt: fromToday(-5, '14:21'),
  },
  {
    id: 'activity-4',
    userId: 'mari',
    applicationId: 'app-0151',
    type: 'draft-saved',
    occurredAt: fromToday(-6, '16:40'),
  },
  {
    id: 'activity-5',
    userId: 'mari',
    applicationId: 'app-0098',
    type: 'submitted',
    occurredAt: fromToday(-47, '11:30'),
  },
  {
    id: 'activity-6',
    userId: 'mari',
    applicationId: 'app-0087',
    type: 'submitted',
    occurredAt: fromToday(-59, '15:45'),
  },
  {
    id: 'activity-7',
    userId: 'mari',
    applicationId: 'app-0311',
    type: 'decision-approved',
    occurredAt: fromToday(-569, '10:00'),
  },
  {
    id: 'activity-8',
    userId: 'mari',
    applicationId: 'app-0311',
    type: 'submitted',
    occurredAt: fromToday(-583, '12:05'),
  },
  {
    id: 'activity-9',
    userId: 'mari',
    applicationId: 'app-0199',
    type: 'decision-rejected',
    occurredAt: fromToday(-608, '14:00'),
  },
  {
    id: 'activity-10',
    userId: 'mari',
    applicationId: 'app-0199',
    type: 'submitted',
    occurredAt: fromToday(-626, '09:40'),
  },
] satisfies ActivityEvent[];
