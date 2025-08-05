import dayjs from 'dayjs';

interface DateFormatter {
  date: Date;
  showTime?: boolean;
}
export default function DateFormatter({ date, showTime }: DateFormatter) {
  return (
    <div className="flex flex-col">
      <span className="whitespace-nowrap">
        {dayjs(date).format('DD MMM YYYY')}
      </span>
      {showTime && (
        <span className="whitespace-nowrap">
          {dayjs(date).format('HH:mm')} hours
        </span>
      )}
    </div>
  );
}
