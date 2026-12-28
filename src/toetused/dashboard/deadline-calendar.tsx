import { Button, Calendar, StatusIndicator, type StatusIndicatorType, Text } from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../i18n/use-language';
import { formatDayMonth } from '../format/format';
import styles from './deadline-calendar.module.scss';
import { type DeadlineItem, DeadlineList } from './deadline-list';

const ignore = () => undefined;

export interface CalendarDeadline extends DeadlineItem {
  status: StatusIndicatorType;
}

interface DeadlineCalendarProps {
  deadlines: CalendarDeadline[];
  // Most important first: a day with several deadlines shows the first status that applies
  statuses: { type: StatusIndicatorType; label: string }[];
}

export const DeadlineCalendar = ({ deadlines, statuses }: Readonly<DeadlineCalendarProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [currentMonth, setCurrentMonth] = useState(() => dayjs().startOf('month').toDate());
  const [selectedDay, setSelectedDay] = useState<Date>();
  const listRef = useRef<HTMLDivElement>(null);

  const deadlinesOn = (day: Date) => deadlines.filter(({ date }) => dayjs(date).isSame(day, 'day'));
  const shownDeadlines = selectedDay ? deadlinesOn(selectedDay) : deadlines;

  const dayStatus = (day: Date) => {
    const dayDeadlines = deadlinesOn(day);

    return statuses.find(({ type }) => dayDeadlines.some(({ status }) => status === type));
  };

  // "Näita kõiki" unmounts on click; move focus to the list so it does not fall back to the page body
  const showAll = () => {
    setSelectedDay(undefined);
    listRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className={styles['deadline-calendar']}>
      <div className={styles['deadline-calendar__calendar']}>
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
        <div className={styles['deadline-calendar__legend']}>
          {statuses.map(({ type, label }) => (
            <span key={type} className={styles['deadline-calendar__legend-item']}>
              <StatusIndicator type={type} />
              <Text element="span" modifiers="small">
                {label}
              </Text>
            </span>
          ))}
        </div>
      </div>
      <div ref={listRef} tabIndex={-1} className={styles['deadline-calendar__list']}>
        {/* The status region stays mounted so screen readers announce the line when a day is selected */}
        <div className={styles['deadline-calendar__selection']}>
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
