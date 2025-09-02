import {
  IncidentStatus,
  IncidentType,
  type Incident,
} from '@/interfaces/incident.interface';
import { residents } from './residentData';
import { UserRole } from '@/interfaces';

export const incidents: Partial<Incident>[] = [
  {
    incident_id: '10',
    resident: residents[0],
    description: `Ensure Margaret takes her morning medication as prescribed.`,
    incident_type: IncidentType.BEHAVIOURAL_PSYCHOLOGICAL,
    status: IncidentStatus.COMPLETED,
    location_description: 'Bathroom',
    created_at: new Date('2025-08-06T18:00:00'),
    reported_at: new Date('2025-10-12'),
    reported_by: {
      fullName: 'Leonardo Decaprio',
      designations: [UserRole.CARE_STAFF],
    },
  },
];
