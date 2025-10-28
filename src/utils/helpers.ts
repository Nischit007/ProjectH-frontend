import dayjs from 'dayjs';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import {
  Colors,
  TaskStatus,
  type GroupDataByResident,
  type IResident,
  type ListQuery,
  type FilterInterface,
  type IUser,
} from '@/interfaces';
import { UserDesignationLabels } from './labelMappings';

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
  if (!date) return null;

  const birthDate = dayjs(date);
  const now = dayjs();

  const years = now.diff(birthDate, 'year');
  const days = now.diff(birthDate.add(years, 'year'), 'day');

  return { years, days };
}

export function getResidentNameWithTitle(resident?: Partial<IResident>) {
  return `${resident?.title || ''} ${resident?.first_name || ''} ${resident?.middle_name || ''} ${resident?.last_name || ''}`?.trim();
}

export const TaskColors: Record<TaskStatus, Colors> = {
  [TaskStatus.INPROGRESS]: Colors.PURPLE,
  [TaskStatus.UPCOMING]: Colors.AMBER,
  [TaskStatus.OVERDUE]: Colors.YELLOW,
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

export const convertFilterToListQuery = (
  query?: Partial<FilterInterface>
): Partial<ListQuery> => {
  if (!query) {
    return {};
  }
  const payload = {
    end_date: query?.date?.[1],
    start_date: query?.date?.[0],
    floor_no: query?.floors?.join(','),
    ...(query?.room_no
      ? {
          room_no: query.room_no,
        }
      : {}),
    resident_id: query?.residents?.join(','),
    is_archive: query?.is_archive || false,
  };

  return Object.fromEntries(
    Object.entries(payload)
      .filter(([key, value]) => key && value != null && value !== '') // skip null, undefined, or empty string
      .map(([key, value]) => [key, String(value)]) // ensure values are strings
  ) as Record<string, string>;
};

export const groupDataByResident = <T extends { resident: Partial<IResident> }>(
  data: T[]
): GroupDataByResident<T>[] => {
  return data?.reduce<GroupDataByResident<T>[]>((acc, curr) => {
    const existing = acc?.find((e) => e?.resident?.id == curr?.resident?.id);
    if (existing) {
      existing.data.push(curr);
    } else {
      acc.push({
        resident: curr?.resident,
        data: [curr],
      });
    }
    return acc;
  }, []);
};

export const exportToExcel = (fileModule: string, worksheetData: unknown[]) => {
  const worksheet = XLSX.utils.json_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, fileModule);

  const excelBuffer = XLSX.write(workbook, {
    bookType: 'xlsx',
    type: 'array',
  });

  const blob = new Blob([excelBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8',
  });
  saveAs(blob, `${fileModule}_${dayjs().format('YYYY-MM-DD_HHmm')}.xlsx`);
};

export const getUserWithDesignation = (user?: Partial<IUser>): string => {
  return `${user?.full_name || ''} ${user?.designation ? `- ${UserDesignationLabels[user?.designation]}` : ''}`;
};
