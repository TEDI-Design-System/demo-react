import type { Application } from '../dashboard/applicant/dashboard-api';
import type { Applicant } from '../dashboard/applicant-type';
import type { Decision } from '../dashboard/signer/signer-api';
import type { UserId } from '../session/users';

export type DecisionRecord = Omit<Decision, 'applicationNumber' | 'projectTitle' | 'applicant' | 'requestedAmount'> & {
  signerId: UserId;
};

interface BaseRecord extends Omit<Application, 'userId'> {
  // Missing when the applicant is not one of the demo users
  userId?: UserId;
  applicant: Applicant;
}

interface UndecidedRecord extends BaseRecord {
  decision?: undefined;
}

export interface DecidedRecord extends BaseRecord {
  amount: number;
  decision: DecisionRecord;
}

// One record per application for all roles. Each api function returns only the part its role may see
export type ApplicationRecord = UndecidedRecord | DecidedRecord;
