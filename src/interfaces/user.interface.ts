export enum EmploymentType {
  CASUAL = 'casual',
}
export enum UserVisibility {
  PUBLIC = 'public',
}
export interface IUser {
  id: string;
  full_name: string;
  email: string;
  user_name: string;
  phone: string;
  organization: string;
  address: string;
  language: string[];
  photo: string;
  employment_type: EmploymentType;
  source: string;
  visibility: UserVisibility;
  assigned_manager: string;
  designation: string;
  joinedOn: Date;
}
