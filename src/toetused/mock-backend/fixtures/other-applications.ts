import dayjs from 'dayjs';

import type { ProcessingStatus } from '../../dashboard/processor/processor-api';
import type { DecisionOutcome } from '../../dashboard/signer/signer-api';
import { USERS } from '../../session/users';
import type { DecidedRecord, DecisionRecord } from '../application-record';
import { APPLICANTS } from './applicants';
import { fromToday } from './from-today';
import { APPLICANT_STATUSES, defaultDeadline, PROCESSORS } from './processing';

// A record without the fields toRecord fills in
type DecidedApplication = Omit<DecidedRecord, 'id' | 'status' | 'updatedAt' | 'processing' | 'decision'> & {
  processor: keyof typeof PROCESSORS;
  deadline?: string;
  decision: Omit<DecisionRecord, 'id' | 'signerId' | 'status' | 'document'>;
};

const AVERAGE_SCORES: Record<DecisionOutcome, number> = { approve: 8.5, 'approve-partially': 7.2, reject: 4.8 };

type DecisionProgress = Pick<DecidedRecord['processing'], 'status' | 'lastActivity'> & {
  decisionStatus: DecisionRecord['status'];
};

const toProgress = (
  { signedAt, returnedAt, receivedAt, outcome }: DecidedApplication['decision'],
  processorName: string,
): DecisionProgress => {
  const signerName = USERS.kati.name;

  if (signedAt) {
    const status: ProcessingStatus = outcome === 'reject' ? 'rejected' : 'approved';

    return {
      status,
      decisionStatus: 'signed',
      lastActivity: { type: 'decision-signed', occurredAt: signedAt, actor: signerName },
    };
  }

  if (returnedAt) {
    return {
      status: 'in-progress',
      decisionStatus: 'returned',
      lastActivity: { type: 'decision-returned', occurredAt: returnedAt, actor: signerName },
    };
  }

  return {
    status: 'signing',
    decisionStatus: 'pending',
    lastActivity: { type: 'decision-sent', occurredAt: receivedAt, actor: processorName },
  };
};

const toRecord = ({ decision, processor, deadline, ...application }: DecidedApplication): DecidedRecord => {
  const { amount, number, submittedAt } = application;
  const shortNumber = number.slice(-4);
  const { status, decisionStatus, lastActivity } = toProgress(decision, PROCESSORS[processor].name);
  const eventDate = dayjs(submittedAt).startOf('day').add(120, 'day').toISOString();

  return {
    ...application,
    id: `app-${shortNumber}`,
    status: APPLICANT_STATUSES[status],
    updatedAt: lastActivity.occurredAt,
    processing: {
      status,
      deadline: deadline ?? defaultDeadline(submittedAt),
      processor: { ...PROCESSORS[processor], assignedAt: dayjs(submittedAt).add(1, 'day').toISOString() },
      projectCost: Math.ceil((amount * 1.3) / 100) * 100,
      eventStart: eventDate,
      eventEnd: eventDate,
      assessment: { assessed: 3, total: 3, average: AVERAGE_SCORES[decision.outcome] },
      infoRequestCount: 0,
      lastActivity,
      hasConversation: false,
    },
    decision: {
      ...decision,
      id: `decision-${shortNumber}`,
      signerId: 'kati',
      status: decisionStatus,
      document: { name: `Otsus_${number}.pdf`, size: 92_000 },
    },
  };
};

const DECIDED_APPLICATIONS: DecidedApplication[] = [
  {
    number: 'T-2026-0135',
    serviceId: 'sportEvent',
    title: 'Kopli rattaralli',
    amount: 2800,
    applicant: APPLICANTS.kopli,
    submittedAt: fromToday(-10, '12:00'),
    processor: 'liis',
    decision: {
      number: '1-3/2026/405',
      outcome: 'reject',
      allocatedAmount: 0,
      reasoning:
        'Taotlusele ei ole lisatud liikluskorralduse kava, mis on tänaval toimuva võistluse puhul kohustuslik.',
      receivedAt: fromToday(-3, '10:00'),
    },
  },
  {
    number: 'T-2026-0132',
    serviceId: 'culturalEvent',
    title: 'Kadrioru valguspidu',
    amount: 6000,
    applicant: APPLICANTS.kadriorg,
    submittedAt: fromToday(-12, '12:00'),
    processor: 'liis',
    decision: {
      number: '1-3/2026/391',
      outcome: 'approve-partially',
      allocatedAmount: 4200,
      reasoning: 'Tehnika rendi kulu ületab piirmäära, seetõttu toetatakse seda osaliselt.',
      receivedAt: fromToday(-8, '10:00'),
      returnedAt: fromToday(-6, '14:30'),
    },
  },
  {
    number: 'T-2026-0129',
    serviceId: 'hobbyEducation',
    title: 'Noorte filmikool',
    amount: 2400,
    applicant: APPLICANTS.nomme,
    submittedAt: fromToday(-15, '12:00'),
    processor: 'jaan',
    decision: {
      number: '1-3/2026/400',
      outcome: 'approve',
      allocatedAmount: 2400,
      reasoning: 'Tegevuskava on põhjalik ja eelarve põhjendatud.',
      receivedAt: fromToday(-5, '10:00'),
      signedAt: fromToday(-4, '14:30'),
    },
  },
  {
    number: 'T-2026-0127',
    serviceId: 'culturalEvent',
    title: 'Lasnamäe laulupäev',
    amount: 3500,
    applicant: APPLICANTS.lasnamae,
    submittedAt: fromToday(-17, '12:00'),
    processor: 'liis',
    decision: {
      number: '1-3/2026/394',
      outcome: 'approve',
      allocatedAmount: 3500,
      reasoning: 'Üritus kaasab linnaosa koore ja on publikule tasuta.',
      receivedAt: fromToday(-7, '10:00'),
      signedAt: fromToday(-5, '14:30'),
    },
  },
  {
    number: 'T-2026-0124',
    serviceId: 'sportEvent',
    title: 'Pirita purjetamisnädal',
    amount: 5200,
    applicant: APPLICANTS.pirita,
    submittedAt: fromToday(-19, '12:00'),
    processor: 'jaan',
    decision: {
      number: '1-3/2026/385',
      outcome: 'approve-partially',
      allocatedAmount: 4000,
      reasoning: 'Toitlustuskulu ei ole abikõlblik ja arvati toetusest maha.',
      receivedAt: fromToday(-10, '10:00'),
      signedAt: fromToday(-9, '14:30'),
    },
  },
  {
    number: 'T-2026-0121',
    serviceId: 'communityProject',
    title: 'Nõmme kogukonnaaed',
    amount: 1800,
    applicant: APPLICANTS.nomme,
    submittedAt: fromToday(-20, '12:00'),
    processor: 'jaan',
    decision: {
      number: '1-3/2026/379',
      outcome: 'approve',
      allocatedAmount: 1800,
      reasoning: 'Projekt loob elanikele püsiva kooskäimise koha.',
      receivedAt: fromToday(-12, '10:00'),
      signedAt: fromToday(-11, '14:30'),
    },
  },
  {
    number: 'T-2026-0118',
    serviceId: 'culturalEvent',
    title: 'Sügiskontsert pargis',
    amount: 2700,
    applicant: APPLICANTS.kadriorg,
    submittedAt: fromToday(-23, '12:00'),
    processor: 'liis',
    decision: {
      number: '1-3/2026/373',
      outcome: 'approve',
      allocatedAmount: 2700,
      reasoning: 'Kava on mitmekesine ja omafinantseering tagatud.',
      receivedAt: fromToday(-14, '10:00'),
      signedAt: fromToday(-12, '14:30'),
    },
  },
  {
    number: 'T-2026-0117',
    serviceId: 'sportEvent',
    title: 'Rannaäärne liikumispäev',
    amount: 900,
    applicant: APPLICANTS.merimetsa,
    submittedAt: fromToday(-24, '12:00'),
    processor: 'kaarel',
    deadline: fromToday(17),
    decision: {
      number: '1-3/2026/409',
      outcome: 'approve',
      allocatedAmount: 900,
      reasoning: 'Üritus on tasuta, avatud kõigile ja vastab toetuse tingimustele.',
      receivedAt: fromToday(-2, '10:00'),
    },
  },
  {
    number: 'T-2026-0116',
    serviceId: 'sportEvent',
    title: 'Kepikõnni sügissari',
    amount: 750,
    applicant: APPLICANTS.merimetsa,
    submittedAt: fromToday(-25, '12:00'),
    processor: 'jaan',
    decision: {
      number: '1-3/2026/364',
      outcome: 'approve',
      allocatedAmount: 750,
      reasoning: 'Sari on osalejatele tasuta ja kulud on mõistlikud.',
      receivedAt: fromToday(-17, '10:00'),
      signedAt: fromToday(-16, '14:30'),
    },
  },
  {
    number: 'T-2026-0113',
    serviceId: 'communityProject',
    title: 'Kopli hoovipäev',
    amount: 1300,
    applicant: APPLICANTS.kopli,
    submittedAt: fromToday(-28, '12:00'),
    processor: 'liis',
    decision: {
      number: '1-3/2026/355',
      outcome: 'reject',
      allocatedAmount: 0,
      reasoning: 'Taotleja ei esitanud puuduvat eelarvet tähtajaks.',
      receivedAt: fromToday(-20, '10:00'),
      signedAt: fromToday(-19, '14:30'),
    },
  },
  {
    number: 'T-2026-0110',
    serviceId: 'hobbyEducation',
    title: 'Laste koorikool',
    amount: 2200,
    applicant: APPLICANTS.lasnamae,
    submittedAt: fromToday(-31, '12:00'),
    processor: 'jaan',
    decision: {
      number: '1-3/2026/346',
      outcome: 'approve',
      allocatedAmount: 2200,
      reasoning: 'Õpe toimub kogu õppeaasta ja juhendajad on kvalifitseeritud.',
      receivedAt: fromToday(-23, '10:00'),
      signedAt: fromToday(-21, '14:30'),
    },
  },
  {
    number: 'T-2026-0107',
    serviceId: 'hobbyEducation',
    title: 'Purjetamise algkursus',
    amount: 3100,
    applicant: APPLICANTS.pirita,
    submittedAt: fromToday(-34, '12:00'),
    processor: 'liis',
    decision: {
      number: '1-3/2026/337',
      outcome: 'approve-partially',
      allocatedAmount: 2500,
      reasoning: 'Varustuse ostu toetatakse kuni 50% ulatuses.',
      receivedAt: fromToday(-26, '10:00'),
      signedAt: fromToday(-25, '14:30'),
    },
  },
  {
    number: 'T-2026-0104',
    serviceId: 'communityProject',
    title: 'Merimetsa koristustalgud',
    amount: 400,
    applicant: APPLICANTS.merimetsa,
    submittedAt: fromToday(-38, '12:00'),
    processor: 'jaan',
    decision: {
      number: '1-3/2026/328',
      outcome: 'approve',
      allocatedAmount: 400,
      reasoning: 'Talgud parandavad metsaala heakorda ja kaasavad elanikke.',
      receivedAt: fromToday(-29, '10:00'),
      signedAt: fromToday(-27, '14:30'),
    },
  },
  {
    number: 'T-2026-0101',
    serviceId: 'culturalEvent',
    title: 'Kadrioru kirjandusõhtud',
    amount: 1600,
    applicant: APPLICANTS.kadriorg,
    submittedAt: fromToday(-42, '12:00'),
    processor: 'liis',
    decision: {
      number: '1-3/2026/316',
      outcome: 'approve',
      allocatedAmount: 1600,
      reasoning: 'Sari on avalik ja eelarve vastab tingimustele.',
      receivedAt: fromToday(-33, '10:00'),
      signedAt: fromToday(-32, '14:30'),
    },
  },
  {
    number: 'T-2026-0096',
    serviceId: 'hobbyEducation',
    title: 'Rattaremondi töötuba',
    amount: 950,
    applicant: APPLICANTS.kopli,
    submittedAt: fromToday(-51, '12:00'),
    processor: 'jaan',
    decision: {
      number: '1-3/2026/304',
      outcome: 'approve',
      allocatedAmount: 950,
      reasoning: 'Töötoad on noortele tasuta ja praktilise sisuga.',
      receivedAt: fromToday(-37, '10:00'),
      signedAt: fromToday(-35, '14:30'),
    },
  },
  {
    number: 'T-2026-0093',
    serviceId: 'sportEvent',
    title: 'Nõmme tänavakorvpall',
    amount: 1900,
    applicant: APPLICANTS.nomme,
    submittedAt: fromToday(-54, '12:00'),
    processor: 'jaan',
    decision: {
      number: '1-3/2026/292',
      outcome: 'approve-partially',
      allocatedAmount: 1500,
      reasoning: 'Auhindade kulu ületab lubatud piirmäära.',
      receivedAt: fromToday(-41, '10:00'),
      signedAt: fromToday(-40, '14:30'),
    },
  },
  {
    number: 'T-2026-0090',
    serviceId: 'communityProject',
    title: 'Naabrite lauluõhtud',
    amount: 850,
    applicant: APPLICANTS.lasnamae,
    submittedAt: fromToday(-57, '12:00'),
    processor: 'liis',
    decision: {
      number: '1-3/2026/283',
      outcome: 'approve',
      allocatedAmount: 850,
      reasoning: 'Üritused toovad kokku eri keelt kõnelevad elanikud.',
      receivedAt: fromToday(-44, '10:00'),
      signedAt: fromToday(-43, '14:30'),
    },
  },
  {
    number: 'T-2026-0085',
    serviceId: 'sportEvent',
    title: 'Pirita rannajooks',
    amount: 2600,
    applicant: APPLICANTS.pirita,
    submittedAt: fromToday(-62, '12:00'),
    processor: 'jaan',
    decision: {
      number: '1-3/2026/271',
      outcome: 'approve',
      allocatedAmount: 2600,
      reasoning: 'Võistlus on hästi ette valmistatud ja turvalisus tagatud.',
      receivedAt: fromToday(-48, '10:00'),
      signedAt: fromToday(-46, '14:30'),
    },
  },
  {
    number: 'T-2026-0082',
    serviceId: 'culturalEvent',
    title: 'Aiakunsti näitus',
    amount: 4800,
    applicant: APPLICANTS.kadriorg,
    submittedAt: fromToday(-65, '12:00'),
    processor: 'liis',
    decision: {
      number: '1-3/2026/259',
      outcome: 'reject',
      allocatedAmount: 0,
      reasoning: 'Sama üritust toetatakse juba teisest linna meetmest.',
      receivedAt: fromToday(-52, '10:00'),
      signedAt: fromToday(-51, '14:30'),
    },
  },
  {
    number: 'T-2026-0079',
    serviceId: 'sportEvent',
    title: 'Metsaraja orienteerumine',
    amount: 700,
    applicant: APPLICANTS.merimetsa,
    submittedAt: fromToday(-68, '12:00'),
    processor: 'jaan',
    decision: {
      number: '1-3/2026/244',
      outcome: 'approve',
      allocatedAmount: 700,
      reasoning: 'Üritus sobib igas vanuses osalejatele.',
      receivedAt: fromToday(-57, '10:00'),
      signedAt: fromToday(-55, '14:30'),
    },
  },
  {
    number: 'T-2026-0075',
    serviceId: 'communityProject',
    title: 'Kopli rattaparkla',
    amount: 2100,
    applicant: APPLICANTS.kopli,
    submittedAt: fromToday(-72, '12:00'),
    processor: 'liis',
    decision: {
      number: '1-3/2026/232',
      outcome: 'approve-partially',
      allocatedAmount: 1700,
      reasoning: 'Toetatakse materjalide ostu, tööjõukulu ei ole abikõlblik.',
      receivedAt: fromToday(-61, '10:00'),
      signedAt: fromToday(-60, '14:30'),
    },
  },
];

// Applications of organisations that are not demo users: only officials see them
export const OTHER_APPLICATIONS = DECIDED_APPLICATIONS.map(toRecord);
