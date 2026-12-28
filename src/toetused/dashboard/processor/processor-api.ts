import dayjs from 'dayjs';

import { respond, store } from '../../mock-backend/mock-backend';
import type { Service } from '../../services/service';
import type { UserId } from '../../session/users';
import type { RepresentedApplicant } from '../applicant-type';
import { isCompleted } from './queue-status';

export type ProcessingStatus = 'new' | 'in-progress' | 'info-requested' | 'signing' | 'approved' | 'rejected';

export interface Processor {
  name: string;
  // Missing when the processor is not one of the demo users
  userId?: UserId;
  assignedAt: string;
}

export interface Processing {
  status: ProcessingStatus;
  deadline: string;
  // Missing while the application is unassigned
  processor?: Processor;
  // Euros
  projectCost: number;
  eventStart: string;
  eventEnd: string;
  // Average score is out of 10
  assessment?: { assessed: number; total: number; average: number };
  infoRequestCount: number;
  lastActivity: {
    type:
      | 'submitted'
      | 'assigned'
      | 'assessed'
      | 'info-requested'
      | 'info-answered'
      | 'decision-sent'
      | 'decision-returned'
      | 'decision-signed';
    occurredAt: string;
    actor: string;
  };
  hasConversation: boolean;
}

export interface QueueApplication extends Processing {
  id: string;
  number: string;
  serviceId: Service['id'];
  title: string;
  applicant: RepresentedApplicant;
  // Euros
  requestedAmount: number;
  submittedAt: string;
}

export interface ApplicationDeadline extends Pick<QueueApplication, 'id' | 'number' | 'status' | 'deadline'> {
  kind: 'application';
  applicantName: string;
  assessment?: { assessed: number; total: number };
}

export interface RoundDeadline {
  kind: 'round-closes';
  id: string;
  deadline: string;
}

export type ProcessorDeadline = ApplicationDeadline | RoundDeadline;

export type RecentActivity = Pick<QueueApplication, 'id' | 'number' | 'lastActivity'>;

const RECENT_ACTIVITY_COUNT = 3;

export const getQueue = (signal: AbortSignal): Promise<QueueApplication[]> =>
  respond(
    'applications',
    store.applications.flatMap((application) => {
      if (!application.processing) return [];

      const { id, number, serviceId, title, applicant, amount, submittedAt, processing } = application;

      return [{ ...processing, id, number, serviceId, title, applicant, requestedAmount: amount, submittedAt }];
    }),
    signal,
  );

// The user's own and unassigned open applications, and the end of the community project round. Nearest first
export const getDeadlines = (userId: UserId, signal: AbortSignal): Promise<ProcessorDeadline[]> => {
  const applicationDeadlines = store.applications.flatMap(({ id, number, applicant, processing }) => {
    if (!processing || isCompleted(processing)) return [];

    const { status, deadline, processor, assessment } = processing;
    if (processor && processor.userId !== userId) return [];

    return [
      {
        kind: 'application' as const,
        id,
        number,
        applicantName: applicant.name,
        status,
        deadline,
        assessment: assessment && { assessed: assessment.assessed, total: assessment.total },
      },
    ];
  });

  const roundDeadlines = store.services.flatMap(({ id, deadline }) =>
    id === 'communityProject' && deadline ? [{ kind: 'round-closes' as const, id, deadline }] : [],
  );

  return respond(
    'deadlines',
    [...applicationDeadlines, ...roundDeadlines].sort(
      (a, b) => dayjs(a.deadline).valueOf() - dayjs(b.deadline).valueOf(),
    ),
    signal,
  );
};

export const getRecentActivity = (userId: UserId, signal: AbortSignal): Promise<RecentActivity[]> =>
  respond(
    'activity',
    store.applications
      .flatMap(({ id, number, processing }) =>
        processing?.processor?.userId === userId ? [{ id, number, lastActivity: processing.lastActivity }] : [],
      )
      .sort((a, b) => dayjs(b.lastActivity.occurredAt).valueOf() - dayjs(a.lastActivity.occurredAt).valueOf())
      .slice(0, RECENT_ACTIVITY_COUNT),
    signal,
  );
