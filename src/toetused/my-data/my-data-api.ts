import { respond, store } from '../mock-backend/mock-backend';
import type { UserId } from '../session/users';

export type Citizenship = 'estonia';

export interface Contact {
  email: string;
  phone: string;
  address: string;
  isRegisterAddress: boolean;
}

export interface RepresentedOrganisation {
  name: string;
  registryCode: string;
  role: 'board-member';
  representation: 'sole';
  validFrom: string;
}

export interface DataView {
  viewerName: string;
  viewedAt: string;
  applicationNumber: string;
}

export interface MyData {
  userId: UserId;
  personalCode: string;
  birthDate: string;
  residence: string;
  citizenship: Citizenship;
  contact: Contact;
  organisations: RepresentedOrganisation[];
  organisationsCheckedAt: string;
  lastView: DataView | null;
}

export const getMyData = async (userId: UserId, signal: AbortSignal): Promise<MyData> => {
  const myData = await respond(
    'myData',
    store.myData.find((candidate) => candidate.userId === userId),
    signal,
  );

  if (!myData) throw new Error(`Mock api error: no personal data for ${userId}`);

  return myData;
};
