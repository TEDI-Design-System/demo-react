import type { Application } from '../dashboard/applicant/dashboard-api';
import type { RepresentedApplicant } from '../dashboard/applicant-type';
import type { Processing, Processor } from '../dashboard/processor/processor-api';
import type { Decision } from '../dashboard/signer/signer-api';
import type { UserId } from '../session/users';

export type DecisionRecord = Omit<
  Decision,
  'applicationNumber' | 'projectTitle' | 'applicant' | 'requestedAmount' | 'processor'
> & {
  signerId: UserId;
};

interface BaseRecord extends Omit<Application, 'userId'> {
  // Missing when the applicant is not one of the demo users
  userId?: UserId;
  applicant: RepresentedApplicant;
}

// Not in the processors' queue, for example a draft
interface UnqueuedRecord extends BaseRecord {
  processing?: undefined;
  decision?: undefined;
}

export interface QueuedRecord extends BaseRecord {
  amount: number;
  submittedAt: string;
  processing: Processing;
  decision?: undefined;
}

export interface DecidedRecord extends BaseRecord {
  amount: number;
  submittedAt: string;
  processing: Processing & { processor: Processor };
  decision: DecisionRecord;
}

// One record per application for all roles. Each api function returns only the part its role may see
export type ApplicationRecord = UnqueuedRecord | QueuedRecord | DecidedRecord;
