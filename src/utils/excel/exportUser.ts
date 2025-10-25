import type { IUser } from '@/interfaces';
import { dateFormatter, exportToExcel, UserTypeLabels } from '@/utils';

export const exportUsersToExcel = (users: IUser[]) => {
  const workSheet = users?.map((u) => {
    return {
      Name: u.full_name || 'N/A',
      Username: u.username || 'N/A',
      Phone: u.contact || 'N/A',
      Type: UserTypeLabels[u.type] || 'N/A',
      'Employee Type': u.employment_type || 'N/A',
      'Assigned Home': u.homes?.map((h) => h.name).join(', ') || 'N/A',
      'Joined On': u.created_at
        ? dateFormatter(u?.created_at, {
            showTime: true,
          })
        : 'N/A',
    };
  });
  exportToExcel('user', workSheet);
};
