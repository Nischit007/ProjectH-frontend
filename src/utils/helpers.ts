import dayjs from 'dayjs';

export function dateFormatter(
  date?: Date,
  config?: {
    showTime?: boolean;
    hideDate?: boolean;
  }
) {
  return dayjs(date).format(
    `${!config?.hideDate ? 'DD MMM YYYY' : ''} ${config?.showTime ? 'hh:mm a' : ''}`
  );
}

export function calculateAge(date?: Date) {
  return dayjs().diff(date, 'year');
}
