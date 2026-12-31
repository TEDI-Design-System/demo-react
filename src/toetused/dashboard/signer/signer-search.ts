import { isDecisionStatus } from './decision-status';
import type { DecisionStatus } from './signer-api';

export const PAGE_SIZES = [10, 25, 50];

export const DEFAULT_SEARCH = { tab: 'pending', page: 1, pageSize: 10 } as const;

export interface SignerSearch {
  tab?: DecisionStatus;
  processor?: string;
  page?: number;
  pageSize?: number;
}

const isPage = (value: unknown): value is number => Number.isInteger(value) && Number(value) > 0;

const isPageSize = (value: unknown): value is number => PAGE_SIZES.some((size) => size === value);

export const validateSignerSearch = ({ tab, processor, page, pageSize }: Record<string, unknown>): SignerSearch => ({
  tab: isDecisionStatus(tab) && tab !== DEFAULT_SEARCH.tab ? tab : undefined,
  processor: typeof processor === 'string' && processor !== '' ? processor : undefined,
  page: isPage(page) && page !== DEFAULT_SEARCH.page ? page : undefined,
  pageSize: isPageSize(pageSize) && pageSize !== DEFAULT_SEARCH.pageSize ? pageSize : undefined,
});
