import { respond, store } from '../../mock-backend/mock-backend';
import type { UserId } from '../../session/users';

export type DecisionStatus = 'pending' | 'signed' | 'returned';

export type DecisionOutcome = 'approve' | 'approve-partially' | 'reject';

export interface Applicant {
  name: string;
  registryCode: string;
}

export interface Decision {
  id: string;
  number: string;
  status: DecisionStatus;
  outcome: DecisionOutcome;
  applicationNumber: string;
  projectTitle: string;
  applicant: Applicant;
  // Euros
  requestedAmount: number;
  allocatedAmount: number;
  reasoning: string;
  processor: string;
  receivedAt: string;
  signedAt?: string;
  returnedAt?: string;
  // Size in bytes
  document: { name: string; size: number };
}

export const getDecisions = (signerId: UserId, signal: AbortSignal): Promise<Decision[]> =>
  respond(
    'applications',
    store.applications.flatMap((application) => {
      if (!application.decision || application.decision.signerId !== signerId) return [];

      const { signerId: _signerId, ...decision } = application.decision;

      return [
        {
          ...decision,
          applicationNumber: application.number,
          projectTitle: application.title,
          applicant: application.applicant,
          requestedAmount: application.amount,
        },
      ];
    }),
    signal,
  );
