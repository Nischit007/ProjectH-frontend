import { IncidentStatus, type Incident } from '@/interfaces';
import {
  dateFormatter,
  exportToExcel,
  getResidentNameWithTitle,
  IncidentTypeLabels,
} from '@/utils';

export const exportIncidentToExcel = (incident: Incident[]) => {
  const workSheet = incident?.map((i) => {
    return {
      Resident: i?.resident ? getResidentNameWithTitle(i.resident) : 'N/A',
      Room: i.resident?.room || 'N/A',

      Date: i?.date ? dateFormatter(i.date, { showTime: true }) : 'N/A',

      'Incident ID': i?.incident_id || 'N/A',

      Type: i?.incident_type
        ? IncidentTypeLabels[i.incident_type] || 'N/A'
        : 'N/A',

      Location: i?.location_description || 'N/A',

      Description: i?.description || 'N/A',

      Reported: i.reported_by?.full_name || 'N/A',
      'Reported At': i?.reported_at
        ? dateFormatter(i.reported_at, {
            showTime: true,
          })
        : 'N/A',

      'Last Completed': i.last_completed_by?.full_name || 'N/A',
      'Last Completed At': i?.last_completed_at
        ? dateFormatter(i.last_completed_at, {
            showTime: true,
          })
        : 'N/A',

      Status:
        i?.status === IncidentStatus.COMPLETED
          ? 'Completed'
          : i?.status === IncidentStatus.INPROGRESS
            ? 'In Progress'
            : 'N/A',
    };
  });

  exportToExcel('incident', workSheet);
};
