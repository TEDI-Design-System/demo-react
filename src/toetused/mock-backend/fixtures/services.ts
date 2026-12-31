import type { Service } from '../../services/service';
import { fromToday } from './from-today';

export const COMMUNITY_ROUND_END = fromToday(58, '23:59');

export const SERVICES = [
  { id: 'communityProject', icon: 'home', availability: 'open', deadline: COMMUNITY_ROUND_END },
  { id: 'hobbyEducation', icon: 'person', availability: 'open', deadline: fromToday(121, '23:59') },
  { id: 'culturalEvent', icon: 'insert_chart', availability: 'opens', opensAt: fromToday(75) },
  { id: 'sportEvent', icon: 'dashboard', availability: 'continuous' },
  { id: 'publicEventPermit', icon: 'description', availability: 'continuous' },
  { id: 'excavationPermit', icon: 'folder', availability: 'continuous' },
] satisfies Service[];
