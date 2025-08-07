import type { IResident } from './resident.interface';
import type { IUser } from './user.interface';



export enum IncidentStatus {
  COMPLETED = 'completed',
  INPROGRESS = 'inprogress',
}

export enum IncidentType {
    SKIN_TEAR = 'skin_tear',
    MEDICATION_ERROR = 'medication_error',
    WOUND='wound',
    FALL='fall'
  }

export interface IIncident {

  created_at: Date;  
  incident_id: number;
  resident: IResident;
  incident_type: IncidentType;
  location: string;
  description : string;
  reported_date: Date;
  status: IncidentStatus;
  user: Partial<IUser>;

}

