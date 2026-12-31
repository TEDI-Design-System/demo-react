import { useSuspenseQuery } from '@tanstack/react-query';
import { getRouteApi } from '@tanstack/react-router';
import { Filter, Search, Tabs } from '@tedi-design-system/react/tedi';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../app-shell/use-is-mobile';
import { useUserId } from '../../session/use-user-id';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../page-search';
import layout from '../queue-layout.module.scss';
import { processorQueries } from './processor-queries';
import styles from './processor-queue.module.scss';
import { DEFAULT_TAB, validateProcessorSearch } from './processor-search';
import { QueueCards } from './queue-cards';
import { AMOUNT_RANGES, isEmptyFilter, matchesFilter, type QueueFilter } from './queue-filter';
import { isInTab, isQueueTab, newestFirst, PROCESSING_STATUSES, QUEUE_TABS } from './queue-status';
import { QueueTable } from './queue-table';

const route = getRouteApi('/toetused/_app/toolaud');

export const ProcessorQueue = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const userId = useUserId();
  const { data: queue } = useSuspenseQuery(processorQueries.queue(userId));
  const search = route.useSearch({ select: validateProcessorSearch });
  const navigate = route.useNavigate();
  const [searchText, setSearchText] = useState('');

  const { tab = DEFAULT_TAB, pageSize = DEFAULT_PAGE_SIZE } = search;
  const services = useMemo(
    () =>
      [...new Set(queue.map(({ serviceId }) => serviceId))]
        .map((id) => ({ value: id, label: t(`toetused.services.${id}.name`) }))
        .toSorted((a, b) => a.label.localeCompare(b.label, 'et')),
    [queue, t],
  );

  const filter: QueueFilter = {
    query: searchText.trim().toLowerCase(),
    // Mobile has no service and amount filters, so values in the URL could not be seen or cleared there
    services: isMobile ? [] : services.map(({ value }) => value).filter((id) => search.service?.includes(id)),
    statuses: search.status ?? [],
    amounts: isMobile ? [] : (search.amount ?? []),
    urgent: search.urgent ?? false,
  };

  const shown = queue
    .filter((application) => isInTab(application, tab, userId) && matchesFilter(application, filter))
    .toSorted(newestFirst);

  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize));
  const page = Math.min(search.page ?? DEFAULT_PAGE, pageCount);

  const updateSearch = (next: Record<string, unknown>) => {
    void navigate({
      search: (previous) => ({ ...validateProcessorSearch({ ...previous, ...next }) }),
      replace: true,
      resetScroll: false,
    });
  };

  const changeSearchText = (value: string) => {
    setSearchText(value);
    if (search.page) updateSearch({ page: undefined });
  };

  const list = {
    applications: shown,
    tab,
    isFiltered: !isEmptyFilter(filter),
    page,
    pageSize,
    onPageChange: (next: number) => updateSearch({ page: next }),
    onPageSizeChange: (next: number) => updateSearch({ pageSize: next, page: undefined }),
  };

  return (
    <Tabs
      className={layout['queue-layout__tabs']}
      value={tab}
      onChange={(next) => {
        if (isQueueTab(next)) updateSearch({ tab: next, page: undefined });
      }}
    >
      <Tabs.List
        className={layout['queue-layout__tab-list']}
        aria-label={t('toetused.processorDashboard.tabs.label')}
        dropdownLabel={t('toetused.processorDashboard.tabs.more', { total: QUEUE_TABS.length - 1 })}
      >
        {QUEUE_TABS.map((id) => (
          <Tabs.Trigger key={id} id={id}>
            {t(`toetused.processorDashboard.${isMobile ? 'tabs.short' : 'tabs'}.${id}`, {
              total: queue.filter((application) => isInTab(application, id, userId)).length,
            })}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <Tabs.Content id={tab} className={`${layout['queue-layout__panel']} ${layout['queue-layout__panel--dense']}`}>
        <div className={styles['processor-queue__search']}>
          <Search
            id="queue-search"
            label={t(`toetused.processorDashboard.${isMobile ? 'filter.short' : 'filter'}.search`)}
            lg={{ size: 'small' }}
            value={searchText}
            onChange={changeSearchText}
          />
        </div>
        <div className={styles['processor-queue__filters']}>
          {!isMobile && (
            <Filter
              className={styles['processor-queue__filter']}
              variant="secondary"
              text={t('toetused.processorDashboard.filter.service')}
              multiselect
              showClear
              options={services}
              selectedValues={filter.services}
              onSelectedValuesChange={(service) => updateSearch({ service, page: undefined })}
            />
          )}
          <Filter
            className={styles['processor-queue__filter']}
            variant="secondary"
            size="large"
            lg={{ size: 'default' }}
            text={t('toetused.processorDashboard.filter.status')}
            multiselect
            showClear
            options={PROCESSING_STATUSES.map((status) => ({
              value: status,
              label: t(`toetused.processorDashboard.status.${status}`),
            }))}
            selectedValues={filter.statuses}
            onSelectedValuesChange={(status) => updateSearch({ status, page: undefined })}
          />
          {!isMobile && (
            <Filter
              className={styles['processor-queue__filter']}
              variant="secondary"
              text={t('toetused.processorDashboard.filter.amount')}
              multiselect
              showClear
              options={AMOUNT_RANGES.map((range) => ({
                value: range,
                label: t(`toetused.processorDashboard.amounts.${range}`),
              }))}
              selectedValues={filter.amounts}
              onSelectedValuesChange={(amount) => updateSearch({ amount, page: undefined })}
            />
          )}
          <Filter
            className={styles['processor-queue__filter']}
            variant="secondary"
            size="large"
            lg={{ size: 'default' }}
            text={t(`toetused.processorDashboard.${isMobile ? 'filter.short' : 'filter'}.urgent`)}
            selected={filter.urgent}
            onSelectedChange={(urgent) => updateSearch({ urgent, page: undefined })}
          />
        </div>
        {/* The key resets the tab's own state (selected and open rows) */}
        {isMobile ? <QueueCards key={tab} {...list} /> : <QueueTable key={tab} {...list} />}
      </Tabs.Content>
    </Tabs>
  );
};
