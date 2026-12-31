import dayjs from 'dayjs';

export const fromToday = (days: number, time = '00:00') => {
  const [hour, minute] = time.split(':').map(Number);

  return dayjs().startOf('day').add(days, 'day').hour(hour).minute(minute).toISOString();
};
