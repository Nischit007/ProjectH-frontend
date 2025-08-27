import type { IFluidBalance } from "@/interfaces";


export const fluidBalance: Partial<IFluidBalance>[] = [
  {
    id: 1,
    date: new Date('2019-05-01'),
    fluid_intake: [
      {
        time: new Date('2019-05-01T13:00:00'),
        intake_type: ['Water,Tea'],
        amount: 200,
        comment: 'Intake chart'
      },
      
    ],
    fluid_output: [
        {
          time: new Date('2019-05-01T13:00:00'),
          output_type: ['Voided Urine,Vomit'],
          amount: 200,
          comment: 'Output chart'
        },
        
      ],
    user: {
        full_name: 'Chis Hemsworth',
        designation: 'Registered Nurse',
      },  
  },
]