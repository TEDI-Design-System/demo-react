import { respond, store } from '../../mock-backend/mock-backend';
import type { UserId } from '../../session/users';
import type { Service } from '../applicant/dashboard-api';
import type { RepresentedApplicant } from '../applicant-type';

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
