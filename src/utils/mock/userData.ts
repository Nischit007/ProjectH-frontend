import type { IUser } from '@/interfaces';
import {
  UserEmploymentType,
  UserSource,
  CertificateStatus,
  UserVisibility,
  UserRole,
} from '@/interfaces';

export const users: Partial<IUser>[] = [
  {
    id: 1,
    full_name: 'Sophie Turner',
    email: 'sophie.turner@example.com',
    username: 'sophie_t',
    contact: '+61412345678',
    organization: 'Aurora Health Ltd',
    full_address: '12 King St, Sydney, NSW 2000',
    language: 'English',
    profile_photo:
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFsZSUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D',
    employment_type: UserEmploymentType.CASUAL,
    source: UserSource.SAME_ORGANISATION,
    visibility: UserVisibility.PUBLIC,
    assigned_manager_id: 'michael_scott',
    designation: UserRole.CARE_STAFF,
    description:
      'I am a dedicated and compassionate Registered Nurse with a strong commitment to delivering high-quality, patient-centered care. With a focus on empathy, professionalism, and clinical expertise, I strive to support individuals and their families through every stage of their health journey. I value teamwork, clear communication, and continuous learning to ensure the best possible outcomes for those under my care. My goal is to make a meaningful difference in the lives of patients by combining clinical skills with genuine compassion and respect.',
    created_at: new Date(),
    cover_photo:
      'https://static.vecteezy.com/system/resources/previews/044/635/311/non_2x/macrame-plant-hangers-displaying-green-ivy-white-wall-background-with-empty-space-for-text-photo.jpg',
    certification_summary: [
      {
        certification: 'CPR (level 2)',
        status: CertificateStatus.ACTIVE,
        issue_date: new Date('2019-05-01'),
        expiry_date: new Date('2026-04-10'),
        issued_by: 'Red Cross',
      },
    ],
  },
];
