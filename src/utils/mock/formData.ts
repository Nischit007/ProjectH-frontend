import { FormStatus, FormType, type Form } from '@/interfaces';
import { users } from './userData';

export const forms: Form[] = [
  {
    id: '1',
    type: FormType.FALL_RISK_ASSESSMENT_TOOL,
    number: 'FRAT-001',
    conducted_by: users[0],
    status: FormStatus.COMPLETED,
    conducted_on: new Date('2024-03-15T09:30:00Z'),
    last_update: new Date('2024-03-15T09:30:00Z'),
  },
  {
    id: '2',
    type: FormType.BRADEN_SCALE,
    number: 'BRADEN-123',
    status: FormStatus.COMPLETED,

    conducted_by: users[0],
    conducted_on: new Date('2024-03-16T14:45:00Z'),
    last_update: new Date('2024-03-16T15:00:00Z'),
  },
  {
    id: '3',
    type: FormType.DE_MORTON_MOBILITY_INDEX,
    number: 'DMMI-789',
    conducted_by: users[1],
    status: FormStatus.COMPLETED,

    conducted_on: new Date('2024-03-17T11:20:00Z'),
    last_update: new Date('2024-03-17T11:20:00Z'),
  },
  {
    id: '4',
    type: FormType.DELIRIUM_SCREEN,
    number: 'DS-456',
    conducted_by: users[2],
    status: FormStatus.INPROGRESS,
    conducted_on: new Date('2024-03-18T16:10:00Z'),
    last_update: new Date('2024-03-18T16:10:00Z'),
  },
];
