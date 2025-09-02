import { UserRole, type IFluidIntake } from '@/interfaces';

export const fluidIntake: Partial<IFluidIntake>[] = [
  {
    id: 1,
    date: new Date('2019-05-01'),
    fluid_restriction: 200,
    target: 300,
    status: 'normal',
    user: {
      fullName: 'Chis Hemsworth',
      designations: [UserRole.CARE_STAFF],
    },
  },
];
