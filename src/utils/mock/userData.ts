import type { IUser, IUserProfile } from '@/interfaces';
import { EmploymentType, UserVisibility } from '@/interfaces'; // assuming the import path

export const users: IUser[] = [
  {
    full_name: 'Sophie Turner',
    email: 'sophie.turner@example.com',
    user_name: 'sophie_t',
    phone: '+61412345678',
    organization: 'Aurora Health Ltd',
    address: '12 King St, Sydney, NSW 2000',
    language: ['English', 'French'],
    photo:
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFsZSUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D',
    employment_type: EmploymentType.CASUAL,
    source: 'LinkedIn',
    visibility: UserVisibility.PUBLIC,
    assigned_manager: 'michael_scott',
    designation: 'Nurse Assistant',
    joinedOn: new Date(),
  },
  {
    full_name: 'Rajesh Hamal',
    email: 'rajesh.hamal@example.com',
    user_name: 'rajesh_h',
    phone: '+9779800000000',
    organization: 'Nepal Wellness Co.',
    address: 'Pulchowk, Lalitpur, Nepal',
    language: ['Nepali', 'English'],
    photo: '',
    employment_type: EmploymentType.CASUAL,
    source: 'Employee Referral',
    visibility: UserVisibility.PUBLIC,
    assigned_manager: 'anita_bhattarai',
    designation: 'Field Worker',
    joinedOn: new Date(),
  },
  {
    full_name: 'Isla Chen',
    email: 'isla.chen@example.com',
    user_name: 'islachen88',
    phone: '+8613912345678',
    organization: 'Harmony Rehab Services',
    address: '88 Renmin Rd, Shanghai, China',
    language: ['Mandarin', 'English'],
    photo: '',
    employment_type: EmploymentType.CASUAL,
    source: 'Indeed',
    visibility: UserVisibility.PUBLIC,
    assigned_manager: 'li_wei',
    designation: 'Therapy Aide',
    joinedOn: new Date(),
  },
  {
    full_name: 'Mohamed Al-Farsi',
    email: 'mohamed.farsi@example.com',
    user_name: 'mohamed_af',
    phone: '+971501234567',
    organization: 'Oasis Elder Care',
    address: 'Al Nahda St, Dubai, UAE',
    language: ['Arabic', 'English'],
    photo: '',
    employment_type: EmploymentType.CASUAL,
    source: 'Company Website',
    visibility: UserVisibility.PUBLIC,
    assigned_manager: 'amina_rahman',
    designation: 'Care Assistant',
    joinedOn: new Date(),
  },
  {
    full_name: 'Emily Novak',
    email: 'emily.novak@example.com',
    user_name: 'emilynovak',
    phone: '+16135557788',
    organization: 'Maple Leaf Senior Living',
    address: '45 Queen St, Toronto, ON, Canada',
    language: ['English', 'Spanish'],
    photo: '',
    employment_type: EmploymentType.CASUAL,
    source: 'Job Fair',
    visibility: UserVisibility.PUBLIC,
    assigned_manager: 'george_foster',
    designation: 'Support Worker',
    joinedOn: new Date(),
  },
];



export const userprofile: IUserProfile[] = [
  {
    user: {
      full_name: "Leonardo Decaprio",
      designation: "Registered Nurse",
      photo: "https://randomuser.me/api/portraits/men/75.jpg",
      email:'leonardo.decaprio@gmail.com'
    },
  },
];
