import type { Service } from '../../dashboard/applicant/dashboard-api';
import { fromToday } from './from-today';

export const SERVICES = [
  { id: 'communityProject', icon: 'home', availability: 'open', deadline: fromToday(58, '23:59') },
  { id: 'hobbyEducation', icon: 'person', availability: 'open', deadline: fromToday(121, '23:59') },
  { id: 'culturalEvent', icon: 'insert_chart', availability: 'opens', opensAt: fromToday(75) },
  { id: 'sportEvent', icon: 'dashboard', availability: 'continuous' },
  { id: 'publicEventPermit', icon: 'description', availability: 'continuous' },
  { id: 'excavationPermit', icon: 'folder', availability: 'continuous' },
] satisfies Service[];
