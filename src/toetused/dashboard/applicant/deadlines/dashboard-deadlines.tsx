import { useSuspenseQuery } from '@tanstack/react-query';
import { Button, Calendar, StatusIndicator, Text } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../../i18n/use-language';
import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { formatDayMonth } from '../../../format/format';
import { useUserId } from '../../../session/use-user-id';
import type { Deadline } from '../dashboard-api';
import { dashboardQueries } from '../dashboard-queries';
import { DashboardSectionCard } from '../dashboard-section-card';
import styles from './dashboard-deadlines.module.scss';
import { DeadlineList, needsAction } from './deadline-list';

const ignore = () => undefined;

export const DashboardDeadlines = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <DashboardSectionCard title={t('toetused.dashboard.deadlines.title')} skeletonHeight={isMobile ? 80 : 560}>
      <Deadlines />
    </DashboardSectionCard>
  );
};

const Deadlines = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const userId = useUserId();
  const { data: deadlines } = useSuspenseQuery(dashboardQueries.deadlines(userId));

  if (!isMobile) return <DeadlineCalendar deadlines={deadlines} />;

  const actionDeadlines = deadlines.filter(needsAction);

  if (actionDeadlines.length === 0) {
    return <Text color="secondary">{t('toetused.dashboard.deadlines.noneAction')}</Text>;
  }

  return <DeadlineList deadlines={actionDeadlines} />;
};

interface DeadlineCalendarProps {
  deadlines: Deadline[];
}

const DeadlineCalendar = ({ deadlines }: Readonly<DeadlineCalendarProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [currentMonth, setCurrentMonth] = useState(() => dayjs().startOf('month').toDate());
  const [selectedDay, setSelectedDay] = useState<Date>();
  const listRef = useRef<HTMLDivElement>(null);

  const actionStatus = { type: 'warning', label: t('toetused.dashboard.deadlines.action') } as const;
  const infoStatus = { type: 'inactive', label: t('toetused.dashboard.deadlines.info') } as const;

  const deadlinesOn = (day: Date) => deadlines.filter(({ date }) => dayjs(date).isSame(day, 'day'));
  const shownDeadlines = selectedDay ? deadlinesOn(selectedDay) : deadlines;

  const dayStatus = (day: Date) => {
    const dayDeadlines = deadlinesOn(day);

    if (dayDeadlines.length === 0) return undefined;

    return dayDeadlines.some(needsAction) ? actionStatus : infoStatus;
  };

  // "Näita kõiki" unmounts on click; move focus to the list so it does not fall back to the page body
  const showAll = () => {
    setSelectedDay(undefined);
    listRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className={styles['dashboard-deadlines']}>
      <div className={styles['dashboard-deadlines__calendar']}>
        <Calendar
          value={selectedDay}
          currentMonth={currentMonth}
          setCurrentMonth={setCurrentMonth}
          handleSelect={(value) => setSelectedDay(value instanceof Date ? value : undefined)}
          applyValue={ignore}
          monthYearSelectType="dropdown"
          dayStatus={dayStatus}
          fullWidth
        />
        <div className={styles['dashboard-deadlines__legend']}>
          {[actionStatus, infoStatus].map(({ type, label }) => (
            <span key={type} className={styles['dashboard-deadlines__legend-item']}>
              <StatusIndicator type={type} />
              <Text element="span" modifiers="small">
                {label}
              </Text>
            </span>
          ))}
        </div>
      </div>
      <div ref={listRef} tabIndex={-1} className={styles['dashboard-deadlines__list']}>
        {/* The status region stays mounted so screen readers announce the line when a day is selected */}
        <div className={styles['dashboard-deadlines__selection']}>
          <span role="status">
            {selectedDay && (
              <Text element="span">
                {t('toetused.dashboard.deadlines.selectedDay', { date: formatDayMonth(selectedDay, language) })}
              </Text>
            )}
          </span>
          {selectedDay && (
            <Button visualType="link" onClick={showAll}>
              {t('toetused.dashboard.deadlines.showAll')}
            </Button>
          )}
        </div>
        {selectedDay && shownDeadlines.length === 0 ? (
          <Text color="secondary">{t('toetused.dashboard.deadlines.noneOnDay')}</Text>
        ) : (
          <DeadlineList deadlines={shownDeadlines} />
        )}
      </div>
    </div>
  );
};
