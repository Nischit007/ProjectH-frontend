import { Colors, TaskStatus, type IResident } from '@/interfaces';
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

export function getResidentNameWithTitle(resident: Partial<IResident>) {
  return `${resident?.title || ''} ${resident?.full_name}`?.trim();
}

export const TaskColors: Record<TaskStatus, Colors> = {
  [TaskStatus.INPROGRESS]: Colors.PURPLE,
  [TaskStatus.UPCOMING]: Colors.AMBER,
  [TaskStatus.OVERDEW]: Colors.YELLOW,
};

export const getNextStepIndex = (
  delta: -1 | 1,
  totalIndex: number,
  currentIndex: number
) => {
  return Math.min(Math.max(currentIndex + delta, 0), totalIndex - 1);
};
