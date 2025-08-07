import dayjs from 'dayjs';

interface DateFormatter {
  date: Date;
  showTime?: boolean;
  hideDate?: boolean;
}
export default function DateFormatter({
  date,
  showTime,
  hideDate,
}: DateFormatter) {
  return (
    <div className="flex flex-col">
      {!hideDate && (
        <span className="whitespace-nowrap">
          {dayjs(date).format('DD MMM YYYY')}
        </span>
      )}
      {showTime && (
        <span className="whitespace-nowrap">
          {dayjs(date).format('hh:mm a')}
        </span>
      )}
    </div>
  );
}
