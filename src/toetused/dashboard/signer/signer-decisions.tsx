import { useSuspenseQuery } from '@tanstack/react-query';
import { getRouteApi } from '@tanstack/react-router';
import { Col, Row, Search, Select, Tabs } from '@tedi-design-system/react/tedi';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../app-shell/use-is-mobile';
import { useUserId } from '../../session/use-user-id';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../page-search';
import layout from '../queue-layout.module.scss';
import { DecisionCards } from './decision-cards';
import { DECISION_STATUSES, isDecisionStatus, newestFirst } from './decision-status';
import { DecisionTable } from './decision-table';
import type { Decision } from './signer-api';
import styles from './signer-decisions.module.scss';
import { signerQueries } from './signer-queries';
import { DEFAULT_TAB, type SignerSearch, validateSignerSearch } from './signer-search';

const ALL_PROCESSORS = '';

const route = getRouteApi('/toetused/_app/toolaud');

const matchesQuery = ({ number, applicant, projectTitle }: Decision, query: string) =>
  [number, applicant.name, projectTitle].some((text) => text.toLowerCase().includes(query));

export const SignerDecisions = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const userId = useUserId();
  const { data: decisions } = useSuspenseQuery(signerQueries.decisions(userId));
  const search = route.useSearch({ select: validateSignerSearch });
  const navigate = route.useNavigate();
  const [searchText, setSearchText] = useState('');

  const { tab = DEFAULT_TAB, pageSize = DEFAULT_PAGE_SIZE } = search;
  const processors = useMemo(
    () => [...new Set(decisions.map(({ processor }) => processor))].toSorted((a, b) => a.localeCompare(b, 'et')),
    [decisions],
  );
  const processor = processors.find((name) => name === search.processor);
  const query = searchText.trim().toLowerCase();
  const isFiltered = !isMobile && (query !== '' || processor !== undefined);

  const shown = useMemo(
    () =>
      decisions
        .filter((decision) => decision.status === tab)
        .filter(
          (decision) =>
            !isFiltered || ((!processor || decision.processor === processor) && matchesQuery(decision, query)),
        )
        .toSorted(newestFirst),
    [decisions, tab, isFiltered, processor, query],
  );

  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize));
  const page = Math.min(search.page ?? DEFAULT_PAGE, pageCount);

  const updateSearch = (next: SignerSearch) => {
    void navigate({
      search: (previous) => ({ ...validateSignerSearch({ ...previous, ...next }) }),
      replace: true,
      resetScroll: false,
    });
  };

  const changeSearchText = (value: string) => {
    setSearchText(value);
    if (search.page) updateSearch({ page: undefined });
  };

  const paging = {
    page,
    pageSize,
    onPageChange: (next: number) => updateSearch({ page: next }),
    onPageSizeChange: (next: number) => updateSearch({ pageSize: next, page: undefined }),
  };

  const processorOptions = [
    { value: ALL_PROCESSORS, label: t('toetused.signerDashboard.filter.allProcessors') },
    ...processors.map((name) => ({ value: name, label: name })),
  ];

  return (
    <Tabs
      className={layout['queue-layout__tabs']}
      value={tab}
      onChange={(next) => {
        if (isDecisionStatus(next)) updateSearch({ tab: next, page: undefined });
      }}
    >
      <Tabs.List
        className={layout['queue-layout__tab-list']}
        aria-label={t('toetused.signerDashboard.tabs.label')}
        dropdownLabel={t('toetused.signerDashboard.tabs.more', { total: DECISION_STATUSES.length - 1 })}
      >
        {DECISION_STATUSES.map((status) => (
          <Tabs.Trigger key={status} id={status}>
            {t(`toetused.signerDashboard.tabs.${status}`, {
              total: decisions.filter((decision) => decision.status === status).length,
            })}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {/* The key resets the tab's own state (selected and open rows) */}
      <Tabs.Content key={tab} id={tab} className={layout['queue-layout__panel']}>
        {isMobile ? (
          <DecisionCards decisions={shown} status={tab} {...paging} />
        ) : (
          <>
            <Row gutterX={3}>
              <Col lg={6} xxl={3}>
                <Search
                  id="decision-search"
                  label={t('toetused.signerDashboard.filter.search')}
                  size="small"
                  value={searchText}
                  onChange={changeSearchText}
                />
              </Col>
              <Col lg={4} xxl="auto">
                <Select
                  id="decision-processor"
                  className={styles['signer-decisions__processor']}
                  label={t('toetused.signerDashboard.filter.processor')}
                  size="small"
                  options={processorOptions}
                  value={processorOptions.find(({ value }) => value === (processor ?? ALL_PROCESSORS))}
                  isClearable={false}
                  isSearchable={false}
                  onChange={(option) => {
                    if (option && 'value' in option) {
                      updateSearch({ processor: option.value || undefined, page: undefined });
                    }
                  }}
                />
              </Col>
            </Row>
            <DecisionTable decisions={shown} status={tab} isFiltered={isFiltered} {...paging} />
          </>
        )}
      </Tabs.Content>
    </Tabs>
  );
};
