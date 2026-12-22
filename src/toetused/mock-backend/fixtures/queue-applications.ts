import type { Processing } from '../../dashboard/processor/processor-api';
import type { QueuedRecord } from '../application-record';
import { APPLICANTS } from './applicants';
import { fromToday } from './from-today';
import { APPLICANT_STATUSES, defaultDeadline, PROCESSORS } from './processing';

type LastActivity = Processing['lastActivity'];

// Dates are days from today
interface QueueRow extends Pick<QueuedRecord, 'number' | 'serviceId' | 'title' | 'amount'> {
  applicant: keyof typeof APPLICANTS;
  projectCost: number;
  submitted: number;
  event: [start: number, end: number];
}

interface OpenRow extends QueueRow {
  deadline?: number;
}

interface AssignedRow extends OpenRow {
  status?: 'in-progress' | 'info-requested';
  assessment?: Processing['assessment'];
  infoRequestCount?: number;
  hasConversation?: boolean;
  lastActivity?: LastActivity;
}

interface CompletedRow extends QueueRow {
  status: 'approved' | 'rejected';
  processor: keyof typeof PROCESSORS;
  averageScore: number;
}

const toRecord = (
  { number, serviceId, title, amount, applicant, projectCost, submitted, event }: QueueRow,
  processing: Pick<Processing, 'status' | 'lastActivity'> & Partial<Processing>,
): QueuedRecord => {
  const submittedAt = fromToday(submitted, '12:00');

  return {
    id: `app-${number.slice(-4)}`,
    number,
    serviceId,
    title,
    amount,
    applicant: APPLICANTS[applicant],
    status: APPLICANT_STATUSES[processing.status],
    submittedAt,
    updatedAt: processing.lastActivity.occurredAt,
    processing: {
      deadline: defaultDeadline(submittedAt),
      projectCost,
      eventStart: fromToday(event[0]),
      eventEnd: fromToday(event[1]),
      infoRequestCount: 0,
      hasConversation: false,
      ...processing,
    },
  };
};

const toUnassigned = (row: OpenRow) =>
  toRecord(row, {
    status: 'new',
    ...(row.deadline !== undefined && { deadline: fromToday(row.deadline) }),
    lastActivity: {
      type: 'submitted',
      occurredAt: fromToday(row.submitted, '12:00'),
      actor: APPLICANTS[row.applicant].representative.name,
    },
  });

const toKaarels = ({ status = 'in-progress', deadline, lastActivity, ...row }: AssignedRow) => {
  const assignedAt = fromToday(row.submitted + 1, '09:00');

  return toRecord(row, {
    status,
    processor: { ...PROCESSORS.kaarel, assignedAt },
    ...(deadline !== undefined && { deadline: fromToday(deadline) }),
    assessment: row.assessment,
    infoRequestCount: row.infoRequestCount ?? 0,
    hasConversation: row.hasConversation ?? false,
    lastActivity: lastActivity ?? { type: 'assigned', occurredAt: assignedAt, actor: PROCESSORS.kaarel.name },
  });
};

const toCompleted = ({ status, processor, averageScore, ...row }: CompletedRow) =>
  toRecord(row, {
    status,
    processor: { ...PROCESSORS[processor], assignedAt: fromToday(row.submitted + 1, '09:00') },
    assessment: { assessed: 3, total: 3, average: averageScore },
    lastActivity: { type: 'decision-signed', occurredAt: fromToday(row.submitted + 14, '14:30'), actor: 'Toomas Sepp' },
  });

const assessedByLiis = (daysFromToday: number): LastActivity => ({
  type: 'assessed',
  occurredAt: fromToday(daysFromToday, '13:15'),
  actor: PROCESSORS.liis.name,
});

const UNASSIGNED_ROWS: OpenRow[] = [
  {
    number: 'T-2026-0140',
    applicant: 'vanalinna',
    serviceId: 'culturalEvent',
    title: 'Vanalinna päevad',
    amount: 3000,
    projectCost: 4200,
    submitted: -7,
    deadline: 53,
    event: [190, 192],
  },
  {
    number: 'T-2026-0120',
    applicant: 'telliskivi',
    serviceId: 'culturalEvent',
    title: 'Hoovikino suvi 2027',
    amount: 4000,
    projectCost: 5500,
    submitted: -21,
    deadline: 22,
    event: [200, 270],
  },
  {
    number: 'T-2026-0119',
    applicant: 'pirita',
    serviceId: 'hobbyEducation',
    title: 'Noorte meremeeste kool',
    amount: 2300,
    projectCost: 3100,
    submitted: -22,
    event: [150, 240],
  },
];

const KAARELS_ROWS: AssignedRow[] = [
  {
    number: 'T-2026-0139',
    applicant: 'pelgulinna',
    serviceId: 'communityProject',
    title: 'Pelgulinna jõululaat',
    amount: 2800,
    projectCost: 3600,
    submitted: -8,
    deadline: 2,
    event: [25, 26],
    assessment: { assessed: 3, total: 3, average: 8.1 },
    lastActivity: assessedByLiis(-2),
  },
  {
    number: 'T-2026-0131',
    applicant: 'kopliNoored',
    serviceId: 'sportEvent',
    title: 'Noorte tänavakorvpall',
    amount: 3200,
    projectCost: 4100,
    submitted: -13,
    deadline: 30,
    event: [165, 167],
    status: 'info-requested',
    infoRequestCount: 1,
    hasConversation: true,
    lastActivity: { type: 'info-requested', occurredAt: fromToday(-3, '11:20'), actor: PROCESSORS.kaarel.name },
  },
  {
    number: 'T-2026-0128',
    applicant: 'sitsi',
    serviceId: 'communityProject',
    title: 'Sitsi aiapäevad',
    amount: 1500,
    projectCost: 1900,
    submitted: -16,
    deadline: 27,
    event: [180, 181],
    assessment: { assessed: 1, total: 3, average: 7 },
    lastActivity: assessedByLiis(-5),
  },
  {
    number: 'T-2026-0115',
    applicant: 'telliskivi',
    serviceId: 'communityProject',
    title: 'Telliskivi parandustuba',
    amount: 950,
    projectCost: 1200,
    submitted: -26,
    event: [90, 90],
    assessment: { assessed: 2, total: 3, average: 7.5 },
    lastActivity: assessedByLiis(-9),
  },
  {
    number: 'T-2026-0112',
    applicant: 'nomme',
    serviceId: 'hobbyEducation',
    title: 'Noorte fotoring',
    amount: 1700,
    projectCost: 2300,
    submitted: -29,
    event: [60, 210],
  },
  {
    number: 'T-2026-0109',
    applicant: 'kadriorg',
    serviceId: 'culturalEvent',
    title: 'Kadrioru talvekontsert',
    amount: 5400,
    projectCost: 7800,
    submitted: -32,
    event: [55, 55],
    assessment: { assessed: 2, total: 3, average: 8 },
    lastActivity: assessedByLiis(-12),
  },
  {
    number: 'T-2026-0105',
    applicant: 'kopliNoored',
    serviceId: 'sportEvent',
    title: 'Kopli rulapäev',
    amount: 2100,
    projectCost: 2700,
    submitted: -37,
    event: [140, 140],
    assessment: { assessed: 3, total: 3, average: 7.8 },
    lastActivity: assessedByLiis(-7),
  },
  {
    number: 'T-2026-0103',
    applicant: 'pelgulinna',
    serviceId: 'hobbyEducation',
    title: 'Pelgulinna käsitööring',
    amount: 800,
    projectCost: 1000,
    submitted: -39,
    event: [45, 160],
    assessment: { assessed: 3, total: 3, average: 9.2 },
    lastActivity: assessedByLiis(-10),
  },
  {
    number: 'T-2026-0102',
    applicant: 'lasnamae',
    serviceId: 'culturalEvent',
    title: 'Lasnamäe rahvamuusikapäev',
    amount: 3900,
    projectCost: 5200,
    submitted: -41,
    event: [120, 121],
    assessment: { assessed: 3, total: 3, average: 6.4 },
    lastActivity: assessedByLiis(-6),
  },
];

const COMPLETED_ROWS: CompletedRow[] = [
  {
    number: 'T-2026-0072',
    applicant: 'sitsi',
    serviceId: 'communityProject',
    title: 'Sitsi naabrivalve',
    amount: 600,
    projectCost: 800,
    submitted: -76,
    event: [-40, -40],
    status: 'approved',
    processor: 'kaarel',
    averageScore: 8.3,
  },
  {
    number: 'T-2026-0069',
    applicant: 'vanalinna',
    serviceId: 'culturalEvent',
    title: 'Vanalinna valguskäik',
    amount: 4400,
    projectCost: 6100,
    submitted: -80,
    event: [-35, -34],
    status: 'approved',
    processor: 'jaan',
    averageScore: 8.9,
  },
  {
    number: 'T-2026-0066',
    applicant: 'telliskivi',
    serviceId: 'culturalEvent',
    title: 'Tänavakunsti festival',
    amount: 7200,
    projectCost: 11_000,
    submitted: -84,
    event: [-45, -43],
    status: 'rejected',
    processor: 'liis',
    averageScore: 4.6,
  },
  {
    number: 'T-2026-0063',
    applicant: 'pelgulinna',
    serviceId: 'communityProject',
    title: 'Pelgulinna kohvikupäev',
    amount: 1100,
    projectCost: 1500,
    submitted: -88,
    event: [-60, -60],
    status: 'approved',
    processor: 'kaarel',
    averageScore: 7.9,
  },
  {
    number: 'T-2026-0060',
    applicant: 'kopliNoored',
    serviceId: 'hobbyEducation',
    title: 'Kopli räpikool',
    amount: 1950,
    projectCost: 2600,
    submitted: -92,
    event: [-70, 60],
    status: 'approved',
    processor: 'jaan',
    averageScore: 8.4,
  },
  {
    number: 'T-2026-0057',
    applicant: 'nomme',
    serviceId: 'sportEvent',
    title: 'Nõmme suusasari',
    amount: 2900,
    projectCost: 3700,
    submitted: -97,
    event: [20, 80],
    status: 'approved',
    processor: 'liis',
    averageScore: 7.7,
  },
  {
    number: 'T-2026-0054',
    applicant: 'merimetsa',
    serviceId: 'sportEvent',
    title: 'Merimetsa öömatk',
    amount: 500,
    projectCost: 700,
    submitted: -101,
    event: [-65, -64],
    status: 'rejected',
    processor: 'kaarel',
    averageScore: 5.1,
  },
  {
    number: 'T-2026-0050',
    applicant: 'lasnamae',
    serviceId: 'hobbyEducation',
    title: 'Trummiring lastele',
    amount: 1400,
    projectCost: 1800,
    submitted: -107,
    event: [-80, 100],
    status: 'approved',
    processor: 'jaan',
    averageScore: 8.6,
  },
  {
    number: 'T-2026-0046',
    applicant: 'sitsi',
    serviceId: 'communityProject',
    title: 'Sitsi raamatukapp',
    amount: 350,
    projectCost: 450,
    submitted: -113,
    event: [-90, -90],
    status: 'approved',
    processor: 'liis',
    averageScore: 9,
  },
  {
    number: 'T-2026-0042',
    applicant: 'vanalinna',
    serviceId: 'culturalEvent',
    title: 'Orelimuusika nädal',
    amount: 6500,
    projectCost: 9200,
    submitted: -119,
    event: [-85, -79],
    status: 'approved',
    processor: 'kaarel',
    averageScore: 9.3,
  },
  {
    number: 'T-2026-0038',
    applicant: 'pirita',
    serviceId: 'sportEvent',
    title: 'Pirita avaveeujumine',
    amount: 3300,
    projectCost: 4500,
    submitted: -125,
    event: [-100, -100],
    status: 'rejected',
    processor: 'jaan',
    averageScore: 4.9,
  },
  {
    number: 'T-2026-0033',
    applicant: 'kopli',
    serviceId: 'communityProject',
    title: 'Kopli kogukonnaköök',
    amount: 1250,
    projectCost: 1700,
    submitted: -132,
    event: [-105, 30],
    status: 'approved',
    processor: 'liis',
    averageScore: 8.2,
  },
  {
    number: 'T-2026-0028',
    applicant: 'telliskivi',
    serviceId: 'hobbyEducation',
    title: 'Telliskivi filmiklubi',
    amount: 2000,
    projectCost: 2800,
    submitted: -139,
    event: [-110, 40],
    status: 'approved',
    processor: 'kaarel',
    averageScore: 8,
  },
];

export const QUEUE_APPLICATIONS = [
  ...UNASSIGNED_ROWS.map(toUnassigned),
  ...KAARELS_ROWS.map(toKaarels),
  ...COMPLETED_ROWS.map(toCompleted),
];
