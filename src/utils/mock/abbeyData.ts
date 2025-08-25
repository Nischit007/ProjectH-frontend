import { TypeOfPain, type IAbbey } from "@/interfaces";


export const abbeyPainRecords: IAbbey[] = [
    {
        id: 1,
        date: new Date('2023-10-01'),
        vocalisation: 2,
        facial_expression: 1,
        body_language_change: 3,
        behavioural_change: 0,
        physiological_change: 1,
        physical_change: 2,
        total_pain_score: 9,
        type_of_pain: TypeOfPain.CHRONIC,
        action_taken: ['GP notified', 'Family informed'],
        notes: 'Patient reported moderate pain relief after intervention.',
        user: { full_name:'Chris Hemsworth',designation:'Registered Nurse' } 
      },
      {
        id: 2,
        date: new Date('2023-10-02'),
        vocalisation: 3,
        facial_expression: 3,
        body_language_change: 2,
        behavioural_change: 2,
        physiological_change: 3,
        physical_change: 3,
        total_pain_score: 16, 
        type_of_pain: TypeOfPain.ACUTE,
        action_taken: ['Analgesia administered', 'Heat pack applied'],
        notes: 'Acute pain episode observed.',
        user: { full_name:'Chris Hemsworth',designation:'Registered Nurse' } 
      }

]