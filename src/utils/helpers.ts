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

export function getResidentNameWithTitle(resident?: Partial<IResident>) {
  return `${resident?.title || ''} ${resident?.first_name || ''} ${resident?.middle_name || ''} ${resident?.last_name || ''}`?.trim();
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

export function handleUnknownError(error: unknown): { message: string } {
  function isObjectWithMessage(err: unknown): err is { message: string } {
    return (
      typeof err === 'object' &&
      err !== null &&
      'message' in err &&
      typeof (err as { message: unknown }).message === 'string'
    );
  }

  // Check if the error is a standard JavaScript `Error` instance.
  if (error instanceof Error) {
    return { message: error.message };
  }

  // Check if the error is an object with a `message` property.
  if (isObjectWithMessage(error)) {
    return { message: error.message };
  }

  // If the error is a string, return it as the message.
  if (typeof error === 'string') {
    return { message: error };
  }

  // For all other cases (null, undefined, numbers, etc.), return a generic message.
  return { message: 'An unknown error occurred.' };
}
