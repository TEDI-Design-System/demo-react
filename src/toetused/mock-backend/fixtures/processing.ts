import dayjs from 'dayjs';

import type { ApplicationStatus } from '../../dashboard/applicant/dashboard-api';
import type { ProcessingStatus, Processor } from '../../dashboard/processor/processor-api';
import { USERS } from '../../session/users';

export const PROCESSORS = {
  kaarel: { name: USERS.kaarel.name, userId: 'kaarel' },
  jaan: { name: 'Jaan Tamm' },
  liis: { name: 'Liis Lepp' },
} satisfies Record<string, Omit<Processor, 'assignedAt'>>;

export const APPLICANT_STATUSES: Record<ProcessingStatus, ApplicationStatus> = {
  new: 'in-review',
  'in-progress': 'in-review',
  'info-requested': 'info-requested',
  signing: 'in-review',
  approved: 'approved',
  rejected: 'rejected',
};

const PROCESSING_DAYS = 42;

export const defaultDeadline = (submittedAt: string) =>
  dayjs(submittedAt).startOf('day').add(PROCESSING_DAYS, 'day').toISOString();
