import { type PageSearch, validatePageSearch } from '../page-search';
import { isDecisionStatus } from './decision-status';
import type { DecisionStatus } from './signer-api';

export const DEFAULT_TAB: DecisionStatus = 'pending';

export interface SignerSearch extends PageSearch {
  tab?: DecisionStatus;
  processor?: string;
}

export const validateSignerSearch = (search: Record<string, unknown>): SignerSearch => {
  const { tab, processor } = search;

  return {
    tab: isDecisionStatus(tab) && tab !== DEFAULT_TAB ? tab : undefined,
    processor: typeof processor === 'string' && processor !== '' ? processor : undefined,
    ...validatePageSearch(search),
  };
};
