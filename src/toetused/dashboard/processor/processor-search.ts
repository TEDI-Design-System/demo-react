import { type PageSearch, validatePageSearch } from '../page-search';
import type { ProcessingStatus } from './processor-api';
import { type AmountRange, isAmountRange } from './queue-filter';
import { isProcessingStatus, isQueueTab, type QueueTab } from './queue-status';

export const DEFAULT_TAB: QueueTab = 'mine';

export interface ProcessorSearch extends PageSearch {
  tab?: QueueTab;
  // Not checked here: the filter's options are the services in the queue
  service?: string[];
  status?: ProcessingStatus[];
  amount?: AmountRange[];
  urgent?: true;
}

const isString = (value: unknown): value is string => typeof value === 'string';

const validateList = <T>(value: unknown, isValid: (item: unknown) => item is T): T[] | undefined => {
  if (!Array.isArray(value)) return undefined;

  const items = [...new Set(value.filter(isValid))];

  return items.length > 0 ? items : undefined;
};

export const validateProcessorSearch = (search: Record<string, unknown>): ProcessorSearch => {
  const { tab, service, status, amount, urgent } = search;

  return {
    tab: isQueueTab(tab) && tab !== DEFAULT_TAB ? tab : undefined,
    service: validateList(service, isString),
    status: validateList(status, isProcessingStatus),
    amount: validateList(amount, isAmountRange),
    urgent: urgent === true ? true : undefined,
    ...validatePageSearch(search),
  };
};
