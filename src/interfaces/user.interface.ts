import type { Home } from './home.interface';

export enum UserEmploymentType {
  CASUAL = 'CASUAL',
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME',
  CONTRACTED = 'CONTRACTED',
}

export enum UserSource {
  SAME_ORGANISATION = 'SAME_ORGANISATION',
  EXTERNAL_ORGANISATION = 'EXTERNAL_ORGANISATION',
  UNIVERSITY_PLACEMANT = 'UNIVERSITY_PLACEMENT',
  GOVERNMENT_PROGRAM = 'GOVERNMENT_PROGRAM',
  COMMUNITY_PROGRAM = 'COMMUNITY_PROGRAM',
  INTERNAL_TRANSFER = 'INTERNAL_TRANSFER',
  TEMPORARY_STAFF = 'TEMPORARY_STAFF',
}

export enum UserVisibility {
  PUBLIC = 'PUBLIC',
  PRIVATE = 'PRIVATE',
}

export enum CertificateStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
}

export enum UserDesignation {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  CLINICAL_MANAGER = 'CLINICAL_MANAGER',
  REGISTERED_NURSE = 'REGISTERED_NURSE',
  CARE_STAFF = 'CARE_STAFF',
}

export enum UserType {
  USER = 'USER',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

export interface IUser {
  id: string;
  full_name: string;
  email: string;
  username: string;
  contact: string;
  organisation: string;
  full_address: string;
  languages: string[];
  profile_photo: string;
  employment_type: UserEmploymentType;
  source: UserSource;
  visibility: UserVisibility;
  assigned_manager_id: string;
  designation: UserDesignation;
  description: string;
  created_at: Date;
  cover_photo?: string;
  homes: Home[];
  type: UserType;
  certification_summary: {
    certification: string;
    status: CertificateStatus;
    issue_date: Date;
    expiry_date: Date;
    issued_by: string;
  }[];
}
