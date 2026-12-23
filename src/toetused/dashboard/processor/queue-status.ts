import type { StatusBadgeColor } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';

import type { UserId } from '../../session/users';
import type { ProcessingStatus, QueueApplication } from './processor-api';

const URGENT_DAYS = 7;

export const PROCESSING_STATUSES = [
  'new',
  'in-progress',
  'info-requested',
  'signing',
  'approved',
  'rejected',
] as const satisfies ProcessingStatus[];

export const isProcessingStatus = (value: unknown): value is ProcessingStatus =>
  PROCESSING_STATUSES.some((status) => status === value);

export const STATUS_COLORS: Record<ProcessingStatus, StatusBadgeColor> = {
  new: 'neutral',
  'in-progress': 'brand',
  'info-requested': 'warning',
  signing: 'success',
  approved: 'success',
  rejected: 'danger',
};

export const STAGE_COUNT = 5;

export const STAGES: Record<ProcessingStatus, number> = {
  new: 1,
  'in-progress': 2,
  'info-requested': 2,
  signing: 4,
  approved: 5,
  rejected: 5,
};

export const isCompleted = ({ status }: QueueApplication) => status === 'approved' || status === 'rejected';

export const daysLeft = ({ deadline }: QueueApplication) =>
  dayjs(deadline).startOf('day').diff(dayjs().startOf('day'), 'day');

export const isUrgent = (application: QueueApplication) =>
  !isCompleted(application) && application.status !== 'signing' && daysLeft(application) <= URGENT_DAYS;

export const hasDeadlineBadge = (application: QueueApplication) =>
  application.status === 'in-progress' && isUrgent(application);

export const statusLabelKey = (application: QueueApplication) =>
  hasDeadlineBadge(application)
    ? ('toetused.processorDashboard.urgent.badge' as const)
    : (`toetused.processorDashboard.status.${application.status}` as const);

export const newestFirst = (a: QueueApplication, b: QueueApplication) =>
  dayjs(b.submittedAt).valueOf() - dayjs(a.submittedAt).valueOf();

export const QUEUE_TABS = ['mine', 'unassigned', 'all', 'completed'] as const;

export type QueueTab = (typeof QUEUE_TABS)[number];

export const isQueueTab = (value: unknown): value is QueueTab => QUEUE_TABS.some((tab) => tab === value);

export const isInTab = (application: QueueApplication, tab: QueueTab, userId: UserId) => {
  switch (tab) {
    case 'mine':
      return application.processor?.userId === userId && !isCompleted(application);
    case 'unassigned':
      return !application.processor;
    case 'completed':
      return isCompleted(application);
    case 'all':
      return true;
  }
};

export const summarizeQueue = (queue: QueueApplication[], userId: UserId) => {
  const mine = queue.filter((application) => isInTab(application, 'mine', userId));

  return {
    unassigned: queue.filter((application) => isInTab(application, 'unassigned', userId)).length,
    mine: mine.length,
    infoRequested: mine.filter(({ status }) => status === 'info-requested').length,
    urgent: mine.filter(isUrgent).length,
  };
};
