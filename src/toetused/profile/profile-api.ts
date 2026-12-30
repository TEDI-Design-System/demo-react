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

export interface Profile {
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

const findProfile = (userId: UserId) => {
  const profile = store.profiles.find((candidate) => candidate.userId === userId);

  if (!profile) throw new Error(`Mock api error: no personal data for ${userId}`);

  return profile;
};

export const getProfile = async (userId: UserId, signal: AbortSignal): Promise<Profile> =>
  respond('profiles', findProfile(userId), signal);

export const updateContact = async (userId: UserId, contact: Contact): Promise<Profile> => {
  await respond('profiles', null);

  const profile = findProfile(userId);
  profile.contact = contact;

  return structuredClone(profile);
};

export const updateNotifications = async (userId: UserId, changes: Partial<NotificationSettings>): Promise<Profile> => {
  await respond('profiles', null);

  const profile = findProfile(userId);

  if (!profile.notifications) throw new Error(`Mock api error: no notification settings for ${userId}`);

  profile.notifications = { ...profile.notifications, ...changes };

  return structuredClone(profile);
};
