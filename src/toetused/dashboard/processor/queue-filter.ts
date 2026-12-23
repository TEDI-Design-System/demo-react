import type { Service } from '../applicant/dashboard-api';
import type { ProcessingStatus, QueueApplication } from './processor-api';
import { isUrgent } from './queue-status';

export const AMOUNT_RANGES = ['up-to-1000', '1001-3000', '3001-5000', 'over-5000'] as const;

export type AmountRange = (typeof AMOUNT_RANGES)[number];

export const isAmountRange = (value: unknown): value is AmountRange => AMOUNT_RANGES.some((range) => range === value);

// Euros
const AMOUNT_LIMITS: Record<AmountRange, { over: number; upTo: number }> = {
  'up-to-1000': { over: 0, upTo: 1000 },
  '1001-3000': { over: 1000, upTo: 3000 },
  '3001-5000': { over: 3000, upTo: 5000 },
  'over-5000': { over: 5000, upTo: Infinity },
};

export interface QueueFilter {
  query: string;
  services: Service['id'][];
  statuses: ProcessingStatus[];
  amounts: AmountRange[];
  urgent: boolean;
}

export const isEmptyFilter = ({ query, services, statuses, amounts, urgent }: QueueFilter) =>
  query === '' && services.length === 0 && statuses.length === 0 && amounts.length === 0 && !urgent;

const isInRange = (amount: number, range: AmountRange) =>
  amount > AMOUNT_LIMITS[range].over && amount <= AMOUNT_LIMITS[range].upTo;

export const matchesFilter = (
  application: QueueApplication,
  { query, services, statuses, amounts, urgent }: QueueFilter,
) => {
  const { number, applicant, serviceId, status, requestedAmount } = application;

  return (
    [number, applicant.name].some((text) => text.toLowerCase().includes(query)) &&
    (services.length === 0 || services.includes(serviceId)) &&
    (statuses.length === 0 || statuses.includes(status)) &&
    (amounts.length === 0 || amounts.some((range) => isInRange(requestedAmount, range))) &&
    (!urgent || isUrgent(application))
  );
};
