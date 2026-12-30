import dayjs from 'dayjs';

import type { Profile, RepresentedOrganisation } from '../../profile/profile-api';
import { APPLICANTS } from './applicants';
import { fromToday } from './from-today';
import { PROCESSORS } from './processing';

const organisationsCheckedAt = dayjs().toISOString();

const BOARD_MEMBERSHIP = {
  role: 'board-member',
  representation: 'sole',
  validFrom: '2021-03-12',
} satisfies Partial<RepresentedOrganisation>;

export const MARI = {
  personalCode: '49504080934',
  birthDate: '1995-04-08',
  residence: 'Kalaranna tn 12-4, Põhja-Tallinna linnaosa, Tallinn',
  citizenship: 'estonia',
  registerAddress: 'Kalaranna tn 12-4, Tallinn',
  contact: {
    email: 'mari.maasikas@kalamaja.ee',
    phone: APPLICANTS.kalamaja.representative.phone,
    address: 'Kalaranna tn 12-4, Tallinn',
    isRegisterAddress: true,
  },
  organisations: [
    { name: APPLICANTS.kalamaja.name, registryCode: APPLICANTS.kalamaja.registryCode, ...BOARD_MEMBERSHIP },
    { name: APPLICANTS.pelgulinna.name, registryCode: APPLICANTS.pelgulinna.registryCode, ...BOARD_MEMBERSHIP },
  ],
  organisationsCheckedAt,
  notifications: { statusEmail: true, infoRequestSms: true, deadlineReminder: false, language: 'et' },
} satisfies Omit<Profile, 'userId' | 'lastView'>;

export const PROFILES: Profile[] = [
  {
    ...MARI,
    userId: 'mari',
    lastView: {
      viewerName: PROCESSORS.jaan.name,
      viewedAt: fromToday(-1, '14:32'),
      applicationNumber: 'T-2026-0142',
    },
  },
  { ...MARI, userId: 'mari-new', lastView: null },
  {
    userId: 'kaarel',
    personalCode: '38309170218',
    birthDate: '1983-09-17',
    residence: 'Näidise tn 5-2, Kristiine linnaosa, Tallinn',
    citizenship: 'estonia',
    registerAddress: 'Näidise tn 5-2, Tallinn',
    contact: {
      email: 'kaarel.kask@example.com',
      phone: '+372 5357 9135',
      address: 'Näidise tn 5-2, Tallinn',
      isRegisterAddress: true,
    },
    organisations: [],
    organisationsCheckedAt,
    lastView: null,
    notifications: null,
  },
  {
    userId: 'kati',
    personalCode: '48806050321',
    birthDate: '1988-06-05',
    residence: 'Proovi tn 8, Nõmme linnaosa, Tallinn',
    citizenship: 'estonia',
    registerAddress: 'Proovi tn 8, Tallinn',
    contact: {
      email: 'kati.kask@example.com',
      phone: '+372 5468 0246',
      address: 'Katse tn 3-11, Tartu',
      isRegisterAddress: false,
    },
    organisations: [],
    organisationsCheckedAt,
    lastView: null,
    notifications: null,
  },
];
