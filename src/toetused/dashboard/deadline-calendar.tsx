import {
  Button,
  Calendar,
  Heading,
  StatusIndicator,
  type StatusIndicatorType,
  Text,
} from '@tedi-design-system/react/tedi';
import dayjs from 'dayjs';
import { type ReactNode, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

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
  hideLegend?: boolean;
  title?: string;
  nearest?: DeadlineItem[];
  small?: boolean;
  children?: ReactNode;
}

export const DeadlineCalendar = ({
  deadlines,
  statuses,
  hideLegend,
  title,
  nearest = deadlines,
  small,
  children,
}: Readonly<DeadlineCalendarProps>) => {
  const { t } = useTranslation();
  const [currentMonth, setCurrentMonth] = useState(() => dayjs().startOf('month').toDate());
  const [selectedDay, setSelectedDay] = useState<Date>();
  const listRef = useRef<HTMLDivElement>(null);

  const deadlinesOn = (day: Date) => deadlines.filter(({ date }) => dayjs(date).isSame(day, 'day'));
  const shownDeadlines = selectedDay ? deadlinesOn(selectedDay) : nearest;
  const heading = selectedDay
    ? t('toetused.dashboard.deadlines.selectedDay', { date: formatDayMonth(selectedDay) })
    : title;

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
    <div className={`${styles['deadline-calendar']} ${small ? styles['deadline-calendar--small'] : ''}`}>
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
        {!hideLegend && (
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
        )}
      </div>
      <div ref={listRef} tabIndex={-1} className={styles['deadline-calendar__list']}>
        {/* The status region stays mounted so screen readers announce the line when a day is selected */}
        <div className={styles['deadline-calendar__selection']}>
          <span role="status">
            {title ? (
              <Heading element="h3" modifiers={['small', 'bold']}>
                {heading}
              </Heading>
            ) : (
              heading && <Text element="span">{heading}</Text>
            )}
          </span>
          {selectedDay && (
            <Button visualType="link" size={small ? 'small' : undefined} onClick={showAll}>
              {t('toetused.dashboard.deadlines.showAll')}
            </Button>
          )}
        </div>
        {selectedDay && shownDeadlines.length === 0 ? (
          <Text color="secondary" modifiers={small ? 'small' : undefined}>
            {t('toetused.dashboard.deadlines.noneOnDay')}
          </Text>
        ) : (
          <DeadlineList deadlines={shownDeadlines} small={small} />
        )}
        {children}
      </div>
    </div>
  );
};
