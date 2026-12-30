import type { Organisation } from '../../organisation/organisation-api';
import { USERS } from '../../session/users';
import { APPLICANTS } from './applicants';
import { fromToday } from './from-today';
import { MARI } from './profiles';

const KALAMAJA = {
  name: APPLICANTS.kalamaja.name,
  registryCode: APPLICANTS.kalamaja.registryCode,
  legalForm: 'nonProfit',
  address: 'Kalaranna tn 12-4, Tallinn',
  activityAreas: ['culture', 'community'],
  bankAccount: 'EE12 3456 7890 1234 5678',
  updatedAt: fromToday(-5),
  representatives: [
    {
      id: 'mari-maasikas',
      name: USERS.mari.name,
      personalCode: MARI.personalCode,
      email: MARI.contact.email,
      role: 'board-member',
    },
    {
      id: 'jaan-kask',
      name: 'Jaan Kask',
      personalCode: '38801020345',
      role: 'board-member',
    },
    {
      id: 'liis-lepik',
      name: 'Liis Lepik',
      personalCode: '49002030456',
      email: 'liis.lepik@mail.ee',
      role: 'authorised',
      authorisation: {
        validFrom: fromToday(-78),
        validUntil: fromToday(286),
        grantedBy: USERS.mari.name,
        grantedAt: fromToday(-78),
      },
    },
  ],
} satisfies Omit<Organisation, 'userId' | 'grantOverview'>;

export const ORGANISATIONS: Organisation[] = [
  {
    ...KALAMAJA,
    userId: 'mari',
    grantOverview: { applicationCount: 6, approvedCount: 3, receivedAmount: 6000, missingReportCount: 1 },
  },
  { ...KALAMAJA, userId: 'mari-new', grantOverview: null },
];
