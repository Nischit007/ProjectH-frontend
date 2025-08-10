import { residents } from './residentData';
import {
  ActiveFrequency,
  Role,
  TaskOccurance,
  TaskPriority,
  TaskStatus,
  type ITask,
} from '@/interfaces';

export const tasks: ITask[] = [
  {
    id: 1,
    resident: residents[0],
    title: 'Daily Medication Supervision',
    description: `Ensure Margaret takes her morning medication as prescribed.
Monitor for any side effects or unusual reactions. Record the time and dosage administered.
Check if she has had breakfast before medication. Update logs accordingly.`,
    priority: TaskPriority.LOW,
    status: TaskStatus.UPCOMING,
    is_favourite: true,
    assigned_to: Role.PHYSIO,
    task_occurance: TaskOccurance.EVERYDAY,
    active_frequency: ActiveFrequency.MORE_THAN_ONCE,
    start_date: new Date('2025-08-07'),
    end_date: new Date('2025-08-07'),
    start_time: '08:00',
    end_time: '08:30',
    created_at: new Date('2025-08-06T18:00:00'),
  },
  {
    id: 2,
    resident: residents[1],
    title: 'Wound Dressing Change',
    description: `Change the dressing on John's lower leg wound and assess for any signs of infection.
Clean the area using sterile techniques and apply a new dressing.
Document the wound condition in the chart. Report any concerns to the physician immediately.`,
    priority: TaskPriority.MEDIUM,
    status: TaskStatus.INPROGRESS,
    is_favourite: false,
    assigned_to: Role.NURSE,
    task_occurance: TaskOccurance.DAY,
    active_frequency: ActiveFrequency.MORE_THAN_ONCE,
    start_date: new Date('2025-08-06'),
    end_date: new Date('2025-08-10'),
    start_time: '10:00',
    end_time: '10:45',
    created_at: new Date('2025-08-05T15:00:00'),
  },
  {
    id: 3,
    resident: residents[2],
    title: 'Social Engagement Activity',
    description: `Accompany Asha to the group activity room for the weekly memory game session.
Engage her with light conversation and encourage participation. 
Track emotional response before and after the session.
Notify the activity coordinator if she appears withdrawn or agitated.`,
    priority: TaskPriority.MEDIUM,
    status: TaskStatus.OVERDEW,
    is_favourite: true,
    assigned_to: Role.NURSE,
    task_occurance: TaskOccurance.WEEK,
    active_frequency: ActiveFrequency.ONCE,
    start_date: new Date('2025-08-01'),
    end_date: new Date('2025-08-01'),
    start_time: '15:00',
    end_time: '16:00',
    created_at: new Date('2025-07-30T12:30:00'),
  },
  {
    id: 4,
    resident: residents[3],
    title: 'Physiotherapy Session',
    description: `Assist George in completing his weekly physiotherapy routine focused on lower back mobility.
Encourage gentle movements and provide assistance as needed. 
Ensure proper posture and use of equipment.
Document progress and pain level after the session.`,
    priority: TaskPriority.HIGH,
    status: TaskStatus.UPCOMING,
    is_favourite: false,
    assigned_to: Role.NURSE,
    task_occurance: TaskOccurance.WEEK,
    active_frequency: ActiveFrequency.ONCE,
    start_date: new Date('2025-08-09'),
    end_date: new Date('2025-08-09'),
    start_time: '11:00',
    end_time: '11:45',
    created_at: new Date('2025-08-06T10:15:00'),
  },
  {
    id: 5,
    resident: residents[4],
    title: 'End-of-Life Comfort Check',
    description: `Check Meera's current comfort level and reposition if needed.
Ensure the room temperature and lighting are optimal for her rest.
Speak gently and check if she responds to voice or touch.
Provide emotional support and note any signs of distress or discomfort.`,
    priority: TaskPriority.LOW,
    status: TaskStatus.INPROGRESS,
    is_favourite: true,
    assigned_to: Role.PHYSIO,
    task_occurance: TaskOccurance.EVERYDAY,
    active_frequency: ActiveFrequency.MORE_THAN_ONCE,
    start_date: new Date('2025-08-07'),
    end_date: new Date('2025-08-14'),
    start_time: '09:30',
    end_time: '10:00',
    created_at: new Date('2025-08-06T17:00:00'),
  },
];
