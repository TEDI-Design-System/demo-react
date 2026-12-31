import type { Deadline } from '../../dashboard/applicant/dashboard-api';
import { fromToday } from './from-today';

export const DEADLINES = [
  {
    id: 'deadline-1',
    userId: 'mari',
    kind: 'answer',
    date: fromToday(1),
    applicationTitle: 'Pelgulinna talgupäev',
  },
  {
    id: 'deadline-2',
    userId: 'mari',
    kind: 'draft-expires',
    date: fromToday(12),
    applicationTitle: 'Laste robootikaring',
  },
  {
    id: 'deadline-3',
    userId: 'mari',
    kind: 'decision',
    date: fromToday(37),
    applicationTitle: 'Kalamaja suvefestival 2027',
  },
  {
    id: 'deadline-4',
    userId: 'mari',
    kind: 'report',
    date: fromToday(43),
    applicationTitle: 'Kalamaja rannavolle',
  },
  {
    id: 'deadline-5',
    userId: 'mari',
    kind: 'round-closes',
    date: fromToday(58, '23:59'),
    serviceId: 'communityProject',
  },
  {
    id: 'deadline-6',
    userId: 'mari',
    kind: 'round-closes',
    date: fromToday(121, '23:59'),
    serviceId: 'hobbyEducation',
  },
] satisfies Deadline[];
