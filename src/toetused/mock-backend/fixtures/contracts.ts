import type { Contract } from '../../reports/report-api';
import { fromToday } from './from-today';

export const CONTRACTS = [
  {
    id: 'contract-2025-088',
    number: 'L-2025-088',
    userId: 'mari',
    serviceId: 'sportEvent',
    applicationNumber: 'T-2025-0311',
    projectTitle: 'Kalamaja rannavolle',
    amount: 2000,
    reportDeadline: fromToday(43),
    reportStatus: 'missing',
  },
  {
    id: 'contract-2026-007',
    number: 'L-2026-007',
    userId: 'mari',
    serviceId: 'communityProject',
    applicationNumber: 'T-2026-0012',
    projectTitle: 'Kalamaja suvefestival 2026',
    amount: 4000,
    reportDeadline: fromToday(-49),
    reportStatus: 'approved',
  },
] satisfies Contract[];
