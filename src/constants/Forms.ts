import { FormType } from '@/interfaces';
import { FormTypeLabel } from '@/utils';

const Forms: {
  name: string;
  key: FormType;
  description: string;
}[] = [
  {
    name: FormTypeLabel[FormType.ORAL_HEALTH_ASSESSMENT_TOOL],
    key: FormType.ORAL_HEALTH_ASSESSMENT_TOOL,
    description: 'To assess the oral health condition of residents.',
  },
  {
    name: FormTypeLabel[FormType.FALL_RISK_ASSESSMENT_TOOL],
    key: FormType.FALL_RISK_ASSESSMENT_TOOL,
    description: 'To identify residents at risk of falling.',
  },
  {
    name: FormTypeLabel[FormType.DE_MORTON_MOBILITY_INDEX],
    key: FormType.DE_MORTON_MOBILITY_INDEX,
    description: 'To measure mobility in older adults.',
  },
  {
    name: FormTypeLabel[FormType.BRADEN_SCALE],
    key: FormType.BRADEN_SCALE,
    description: 'To assess pressure injury risk.',
  },
  {
    name: FormTypeLabel[FormType.DELIRIUM_SCREEN],
    key: FormType.DELIRIUM_SCREEN,
    description: 'To detect signs of acute confusion.',
  },
  {
    name: FormTypeLabel[FormType.MINI_NUTRITIONAL_ASSESSMENT],
    key: FormType.MINI_NUTRITIONAL_ASSESSMENT,
    description: 'To evaluate the nutritional status of elderly residents.',
  },
  {
    name: FormTypeLabel[FormType.THE_BARTHEL_INDEX],
    key: FormType.THE_BARTHEL_INDEX,
    description: "To assess a resident's ability to perform daily activities.",
  },
  {
    name: FormTypeLabel[FormType.MOBILITY_AND_TRANSFER_ASSESSMENT],
    key: FormType.MOBILITY_AND_TRANSFER_ASSESSMENT,
    description: 'To assess a resident’s ability to move or transfer.',
  },
  {
    name: FormTypeLabel[FormType.BEHAVIOUR_SUPPORT_PLAN],
    key: FormType.BEHAVIOUR_SUPPORT_PLAN,
    description:
      'To manage challenging behaviours and minimize restrictive practices.',
  },
  {
    name: FormTypeLabel[FormType.SELF_ADMINISTRATION_OF_MEDICATION],
    key: FormType.SELF_ADMINISTRATION_OF_MEDICATION,
    description: 'To assess if a resident can safely manage their meds.',
  },
  {
    name: FormTypeLabel[FormType.ABOUT_ME_ASSESSMENT],
    key: FormType.ABOUT_ME_ASSESSMENT,
    description: 'To capture resident preferences and personal background.',
  },
  {
    name: FormTypeLabel[FormType.ADMISSION_AND_INTAKE],
    key: FormType.ADMISSION_AND_INTAKE,
    description: 'To collect and centralize all essential personal, medical, and administrative information about a resident.',
  },
  {
    name: FormTypeLabel[FormType.MODIFIED_RESIDENT_VERBAL_BRIEF_PAIN],
    key: FormType.MODIFIED_RESIDENT_VERBAL_BRIEF_PAIN,
    description: 'A multidimensional pain assessment tool, like the M-RVBPI, is ideal for the initial assessment of communicative individuals and formal reviews weekly or longer.',
  },
];

export default Forms;
