import type { INote } from '@/interfaces/note.interface';

export const notes: INote[] = [
  {
    id:1,
    full_name: 'Sophie Turner',
    category:'Clinical Note',
    description: 'The patient was observed resting in bed and appeared comfortable. Vital signs were within normal limits, with blood pressure at 132/80 mmHg, heart rate at 76 bpm, and oxygen saturation at 97% on room air. The patient reported mild discomfort in the lower back, rated 3/10 on the pain scale. Paracetamol 500 mg was administered as per PRN order. No adverse reactions noted post-administration. The patient consumed 80% of lunch and tolerated oral intake well. Continence was maintained, and personal hygiene care was provided. Skin integrity remains intact. The patient was cooperative during care and communicated needs clearly. Will continue to monitor and reassess pain in 2 hours.',
    written_name: 'Ritesh Gaire - Registered Nurse',
    writtenAt: '20 May 2025, 12:20',
    image:'https://randomuser.me/api/portraits/men/75.jpg',
    comment:'A positive comment for a doctor clinical work could highlight their thoroughness, communicatiskills, and ability to provide reassurance. For example, "The doctor was very attentive and explained my condition clearly, making me feel at ease about the treatment plan." or "I was impressed by the doctor attention to detail during the examination and their ability to answer all my questions with patience and expertise.'
  },

  {
    id:2,
    full_name: 'Chris Hemsworth',
    category:'Medical Note',
    description: 'The patient consumed 80% of lunch and tolerated oral intake well. Continence was maintained, and personal hygiene care was provided. Skin integrity remains intact. The patient was cooperative during care and communicated needs clearly. Will continue to monitor and reassess pain in 2 hours.',
    written_name: 'Ritesh Gaire - Registered Nurse',
    image:'https://randomuser.me/api/portraits/men/85.jpg',
    writtenAt: '24 May 2025, 11:20',
  },
 
];

  