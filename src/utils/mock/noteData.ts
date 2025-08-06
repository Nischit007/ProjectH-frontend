import { type INote, NoteCategory } from '@/interfaces/note.interface';

export const notes: INote[] = [
  {
    id: 1,
    category: NoteCategory.CLINICAL_NOTE,
    title: 'Meical Note',
    description:
      'The patient was observed resting in bed and appeared comfortable. Vital signs were within normal limits, with blood pressure at 132/80 mmHg, heart rate at 76 bpm, and oxygen saturation at 97% on room air. The patient reported mild discomfort in the lower back, rated 3/10 on the pain scale. Paracetamol 500 mg was administered as per PRN order. No adverse reactions noted post-administration. The patient consumed 80% of lunch and tolerated oral intake well. Continence was maintained, and personal hygiene care was provided. Skin integrity remains intact. The patient was cooperative during care and communicated needs clearly. Will continue to monitor and reassess pain in 2 hours.',
    user: {
      full_name: 'Rites Gaire',
      designation: 'Registered Nurse',
    },
    date: new Date(),
    resident: {
      full_name: 'Sophie Turner',
      photo: 'https://randomuser.me/api/portraits/men/75.jpg',
    },
    comments: [
      {
        comment: 'The patient was observed',
        date: new Date(),
        id: 1,
        user: {
          full_name: 'Rites Gaire',
          designation: 'Registered Nurse',
        },
      },
    ],
  },

  {
    id: 2,
    title: 'Meical Note',
    category: NoteCategory.MEDICAL_NOTE,
    description:
      'The patient consumed 80% of lunch and tolerated oral intake well. Continence was maintained, and personal hygiene care was provided. Skin integrity remains intact. The patient was cooperative during care and communicated needs clearly. Will continue to monitor and reassess pain in 2 hours.',
    user: {
      full_name: 'Rites Gaire',
      designation: 'Registered Nurse',
    },
    date: new Date(),

    resident: {
      full_name: 'Chris Hemsworth',
      photo: 'https://randomuser.me/api/portraits/men/85.jpg',
    },

    comments: [
      {
        comment: 'The patient was observed',
        date: new Date(),
        id: 1,
        user: {
          full_name: 'Rites Gaire',
          designation: 'Registered Nurse',
        },
      },
    ],
  },
];
