import type { StatusBadgeColor } from '@tedi-design-system/react/tedi';

import type { Application, ApplicationStatus } from './dashboard-api';

export const STATUS_COLORS: Record<ApplicationStatus, StatusBadgeColor> = {
  draft: 'neutral',
  'in-review': 'brand',
  'info-requested': 'warning',
  approved: 'success',
  rejected: 'danger',
};

export const isInReview = ({ status }: Application) => status === 'in-review' || status === 'info-requested';

export const isCompleted = ({ status }: Application) => status === 'approved' || status === 'rejected';
