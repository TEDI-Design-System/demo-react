import { respond, store } from '../mock-backend/mock-backend';
import type { UserId } from '../session/users';

export type LegalForm = 'nonProfit';

export type ActivityArea = 'culture' | 'community';

interface Person {
  id: string;
  name: string;
  personalCode: string;
  email?: string;
}

export interface Authorisation {
  validFrom: string;
  validUntil: string;
  grantedBy: string;
  grantedAt: string;
}

interface BoardMember extends Person {
  role: 'board-member';
}

interface AuthorisedPerson extends Person {
  role: 'authorised';
  authorisation: Authorisation;
}

export type Representative = BoardMember | AuthorisedPerson;

export interface GrantOverview {
  applicationCount: number;
  approvedCount: number;
  // Euros
  receivedAmount: number;
  missingReportCount: number;
}

export interface Organisation {
  userId: UserId;
  name: string;
  registryCode: string;
  legalForm: LegalForm;
  address: string;
  activityAreas: ActivityArea[];
  bankAccount: string;
  updatedAt: string;
  representatives: Representative[];
  grantOverview: GrantOverview | null;
}

export const getOrganisation = async (userId: UserId, signal: AbortSignal): Promise<Organisation> => {
  const organisation = await respond(
    'organisations',
    store.organisations.find((candidate) => candidate.userId === userId),
    signal,
  );

  if (!organisation) throw new Error(`Mock api error: no organisation for ${userId}`);

  return organisation;
};
