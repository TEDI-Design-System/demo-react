import type { StatusBadgeColor } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';

import type { Decision, DecisionOutcome, DecisionStatus } from './signer-api';

export const DECISION_STATUSES = ['pending', 'signed', 'returned'] as const satisfies DecisionStatus[];

export const isDecisionStatus = (value: unknown): value is DecisionStatus =>
  DECISION_STATUSES.some((status) => status === value);

export const STATUS_COLORS: Record<DecisionStatus, StatusBadgeColor> = {
  pending: 'warning',
  signed: 'success',
  returned: 'danger',
};

export const OUTCOME_COLORS: Record<DecisionOutcome, StatusBadgeColor> = {
  approve: 'success',
  'approve-partially': 'warning',
  reject: 'danger',
};

// The date the decision got its current status
export const statusDate = ({ receivedAt, signedAt, returnedAt }: Decision) => signedAt ?? returnedAt ?? receivedAt;

export const newestFirst = (a: Decision, b: Decision) =>
  dayjs(statusDate(b)).valueOf() - dayjs(statusDate(a)).valueOf();
