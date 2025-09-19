import { ResidentStatusEnum, type IResident } from '@/interfaces';

export const residents: IResident[] = [
  {
    id: '11',
    groups: [],
    status: ResidentStatusEnum.ACTIVE,
    full_name: 'Bibek',
    email: 'bibek@gmail.com',
    address: 'xyz',
    middle_name: 'Kumar',
    last_name: 'Shrestha',
    room: '10',
    photo: '',
    contact: '9866123983',
    admission_date: new Date(),
  },
];
