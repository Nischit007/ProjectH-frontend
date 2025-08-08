import { IncidentStatus, IncidentType, type IIncident } from '@/interfaces/incident.interface';
import { residents } from './residentData';


export const incidents: IIncident[] = [
  {
    incident_id: 10,
    resident: residents[0],
    description: `Ensure Margaret takes her morning medication as prescribed.`,
     incident_type: IncidentType.SKIN_TEAR,
    status: IncidentStatus.COMPLETED,
    location:'Bathroom',
    created_at: new Date('2025-08-06T18:00:00'),
    reported_date: new Date('2025-10-12'),
    user: {
        full_name: 'Leonardo Decaprio',
        designation: 'RN',
        
      },
  },

  {
    incident_id: 10,
    resident: residents[1],
    description: `Ensure Margaret takes her morning medication as prescribed.`,
     incident_type: IncidentType.FALL,
    status: IncidentStatus.INPROGRESS,
    location:'Bedroom',
    created_at: new Date('2025-08-06T18:00:00'),
    reported_date: new Date('2025-10-12'),
    user: {
        full_name: 'Leonardo Decaprio',
        designation: 'RN',
      },
  },
]