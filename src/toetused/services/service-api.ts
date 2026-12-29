import { respond, store } from '../mock-backend/mock-backend';
import type { Service } from './service';

export const getServices = (signal: AbortSignal): Promise<Service[]> => respond('services', store.services, signal);
