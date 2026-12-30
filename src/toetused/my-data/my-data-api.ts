import type { Language } from '../../i18n/i18n';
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

export interface NotificationSettings {
  statusEmail: boolean;
  infoRequestSms: boolean;
  deadlineReminder: boolean;
  language: Language;
}

export interface MyData {
  userId: UserId;
  personalCode: string;
  birthDate: string;
  residence: string;
  citizenship: Citizenship;
  registerAddress: string;
  contact: Contact;
  organisations: RepresentedOrganisation[];
  organisationsCheckedAt: string;
  lastView: DataView | null;
  notifications: NotificationSettings | null;
}

const findMyData = (userId: UserId) => {
  const myData = store.myData.find((candidate) => candidate.userId === userId);

  if (!myData) throw new Error(`Mock api error: no personal data for ${userId}`);

  return myData;
};

export const getMyData = async (userId: UserId, signal: AbortSignal): Promise<MyData> =>
  respond('myData', findMyData(userId), signal);

export const updateContact = async (userId: UserId, contact: Contact): Promise<MyData> => {
  await respond('myData', null);

  const myData = findMyData(userId);
  myData.contact = contact;

  return structuredClone(myData);
};

export const updateNotifications = async (userId: UserId, changes: Partial<NotificationSettings>): Promise<MyData> => {
  await respond('myData', null);

  const myData = findMyData(userId);

  if (!myData.notifications) throw new Error(`Mock api error: no notification settings for ${userId}`);

  myData.notifications = { ...myData.notifications, ...changes };

  return structuredClone(myData);
};
