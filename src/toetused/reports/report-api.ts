import { respond, store } from '../mock-backend/mock-backend';
import type { Service } from '../services/service';
import type { UserId } from '../session/users';

export type ReportStatus = 'missing' | 'approved';

export interface Contract {
  id: string;
  number: string;
  userId: UserId;
  serviceId: Service['id'];
  applicationNumber: string;
  projectTitle: string;
  // Euros
  amount: number;
  reportDeadline: string;
  reportStatus: ReportStatus;
}

export const getContracts = (userId: UserId, signal: AbortSignal): Promise<Contract[]> =>
  respond(
    'contracts',
    store.contracts.filter((contract) => contract.userId === userId),
    signal,
  );
