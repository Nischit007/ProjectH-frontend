export enum EmploymentType {
  CASUAL = 'casual',
  FULL_TIME = 'full_time',
  PART_TIME = 'part_time',
  CONTRACTED = 'contracted',
}

export enum Source {
  SAME_ORGANISATION = 'same_organisation',
  EXTERNAL_ORGANISATION = 'external_organisation',
  UNIVERSITY_PLACEMANT = 'university_placement',
  GOVERNMENT_PROGRAM = 'government_program',
  COMMUNITY_PROGRAM = 'community_program',
  INTERNAL_TRANSFER = 'internal_transfer',
  TEMPORARY_STAFF = 'temporary_staff',
}

export enum UserVisibility {
  PUBLIC = 'public',
  PRIVATE = 'private',
}

export enum CertificateStatus {
  ACTIVE = 'active',
  EXPIRED = 'expired',
}

export interface IUser {
  id: number;
  full_name: string;
  email: string;
  user_name: string;
  phone: string;
  organization: string;
  address: string;
  language: string[];
  photo: string;
  employment_type: EmploymentType;
  source: Source;
  visibility: UserVisibility;
  assigned_manager: string;
  designation: string;
  description: string;
  joinedOn: Date;
  background_image?: string;

  certification_summary: {
    certification: string;
    status: CertificateStatus;
    issue_date: Date;
    expiry_date: Date;
    issued_by: string;
  }[];
}
