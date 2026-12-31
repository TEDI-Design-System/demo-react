import { respond, store } from '../../mock-backend/mock-backend';
import type { UserId } from '../../session/users';
import type { Applicant } from '../applicant-type';

export type DecisionStatus = 'pending' | 'signed' | 'returned';

export type DecisionOutcome = 'approve' | 'approve-partially' | 'reject';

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
      const { decision, applicant, processing } = application;

      if (!decision || decision.signerId !== signerId) return [];

      // Lists what the signer may see: TypeScript does not report a leaked field
      return [
        {
          id: decision.id,
          number: decision.number,
          status: decision.status,
          outcome: decision.outcome,
          applicationNumber: application.number,
          projectTitle: application.title,
          applicant: { name: applicant.name, registryCode: applicant.registryCode },
          requestedAmount: application.amount,
          allocatedAmount: decision.allocatedAmount,
          reasoning: decision.reasoning,
          processor: processing.processor.name,
          receivedAt: decision.receivedAt,
          signedAt: decision.signedAt,
          returnedAt: decision.returnedAt,
          document: decision.document,
        },
      ];
    }),
    signal,
  );
