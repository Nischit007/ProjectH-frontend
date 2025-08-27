import type { IFluidIntake } from "@/interfaces";

export const fluidIntake: Partial<IFluidIntake>[] = [
  {
    id: 1,
    date: new Date('2019-05-01'),
    fluid_restriction: 200,
    target: 300,
    fluid_intake_record: [
      {
        time: new Date('2019-05-01T13:00:00'),
        fluid_type: ['Water,Tea'],
        amount: 200,
      }, 
    ],
    user: {
        full_name: 'Chis Hemsworth',
        designation: 'Registered Nurse',
      },  
  },
]