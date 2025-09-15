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

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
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
  id: number;
  fullName: string;
  email: string;
  username: string;
  phoneNumber: string;
  organization: string;
  fullAddress: string;
  language: string;
  profilePhoto: string;
  employmentType: UserEmploymentType;
  source: UserSource;
  visibility: UserVisibility;
  assignedManagerId: string;
  designations: UserRole;
  description: string;
  joinedDate: Date;
  coverPhoto?: string;
  certificationSummary: {
    certification: string;
    status: CertificateStatus;
    issueDate: Date;
    expiryDate: Date;
    issuedBy: string;
  }[];
}
