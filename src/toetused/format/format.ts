import dayjs from 'dayjs';

// Estonian groups four-digit numbers only with 'always' (1 240, 4 500 €), as in Figma
export const formatNumber = (value: number, language: string) =>
  new Intl.NumberFormat(language, { useGrouping: 'always' }).format(value);

export const formatAmount = (value: number, language: string) =>
  new Intl.NumberFormat(language, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
    notation: value >= 1_000_000 ? 'compact' : 'standard',
    useGrouping: 'always',
  }).format(value);

export const formatFileSize = (bytes: number, language: string) =>
  `${formatNumber(Math.round(bytes / 1000), language)} KB`;

export const formatDate = (value: string, language: string) =>
  new Intl.DateTimeFormat(language, { day: '2-digit', month: '2-digit', year: 'numeric' }).format(
    dayjs(value).toDate(),
  );

export const formatTime = (value: string, language: string) =>
  new Intl.DateTimeFormat(language, { hour: '2-digit', minute: '2-digit' }).format(dayjs(value).toDate());

export const formatDayMonth = (value: string | Date, language: string) =>
  new Intl.DateTimeFormat(language, { day: '2-digit', month: '2-digit' }).format(dayjs(value).toDate());
