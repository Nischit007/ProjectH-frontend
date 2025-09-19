import * as yup from 'yup';
import type { Form, MobilityTransferAssessmentForm } from '@/interfaces';

export const MobilityTransferFormik = {
  initialValues: (values?: Form<MobilityTransferAssessmentForm>) => {
    return {
      date: values?.data?.date || new Date(),
      data: {
        reason_for_assessment: values?.data?.reason_for_assessment,
        medical_history: values?.data?.medical_history,
        past_history: values?.data?.past_history,
        cognitive_function: values?.data?.cognitive_function,
        history_of_falls: values?.data?.history_of_falls,
        number_of_falls_3_months: values?.data?.number_of_falls_3_months,
        medications: values?.data?.medications,
        present_pain: values?.data?.present_pain || false,
        pain_description: values?.data?.pain_description,
        referral_required: values?.data?.referral_required || false,
        referral_professionals: values?.data?.referral_professionals,

        assessment_management: {
          right_upper_limb:
            values?.data?.assessment_management?.right_upper_limb,
          left_upper_limb: values?.data?.assessment_management?.left_upper_limb,
          right_lower_limb:
            values?.data?.assessment_management?.right_lower_limb,
          left_lower_limb: values?.data?.assessment_management?.left_lower_limb,
          hands: values?.data?.assessment_management?.hands,
          head_neck_trunk: values?.data?.assessment_management?.head_neck_trunk,
        },
        mobility: {
          bed_mobility: {
            status: values?.data?.mobility?.bed_mobility?.status,
            equipment_required:
              values?.data?.mobility?.bed_mobility?.equipment_required,
          },
          lie_to_sit: {
            status: values?.data?.mobility?.lie_to_sit?.status,
            equipment_required: values?.data?.mobility?.lie_to_sit?.status,
          },
          sit_to_stand: {
            status: values?.data?.mobility?.sit_to_stand?.status,
            equipment_required: values?.data?.mobility?.sit_to_stand?.status,
          },
          chair_to_chair: {
            status: values?.data?.mobility?.chair_to_chair?.status,
            equipment_required: values?.data?.mobility?.chair_to_chair?.status,
          },

          ambulation: values?.data?.mobility?.ambulation,
          gait_pattern: values?.data?.mobility?.gait_pattern,
          locomotion: {
            status: values?.data?.mobility?.locomotion?.status,
            mobility_aids_required:
              values?.data?.mobility?.locomotion?.mobility_aids_required,
          },
        },

        balance_and_posture: {
          sitting_balance: {
            status: values?.data?.balance_and_posture?.sitting_balance?.status,
            equipment_required:
              values?.data?.balance_and_posture?.sitting_balance
                ?.equipment_required,
          },
          standing_balance: {
            status: values?.data?.balance_and_posture?.standing_balance?.status,
            equipment_required:
              values?.data?.balance_and_posture?.standing_balance
                ?.equipment_required,
          },
          posture: values?.data?.balance_and_posture?.posture,
        },

        interventions_and_goals: {
          planned_interventions:
            values?.data?.interventions_and_goals?.planned_interventions || [],
          referrals_required:
            values?.data?.interventions_and_goals?.referrals_required,
          resident_preferences:
            values?.data?.interventions_and_goals?.resident_preferences,
          associated_risks:
            values?.data?.interventions_and_goals?.associated_risks,
          risk_mitigation_strategies:
            values?.data?.interventions_and_goals?.risk_mitigation_strategies,
          short_term_goals:
            values?.data?.interventions_and_goals?.short_term_goals || [],
          long_term_goals:
            values?.data?.interventions_and_goals?.long_term_goals || [],
        },
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const ReasonForAssessmentOptions = [
  'New Admission',
  'Scheduled Review',
  'Change in condition or care plan',
  'Facility protocols',
];

export const CongnitiveFunctionOptions = [
  'Alert & Oriented',
  'Memory Impairment',
  'Dementia',
  'Reduced Safety Awareness',
  'Receptive Communication Difficulty',
  'Expressive Communication Difficulty',
  'Behavioural Concerns',
  'Anxiety / Agitation',
];

export const NumberOfFallsOptions = [
  'None',
  '1 Fall',
  '2 Falls',
  '3 Falls',
  '4 or More Falls',
];

export const NumberOfRegularMeications = ['0-4', '5-10', '10 or more'];

export const BodyPartAssessmentOptions = [
  'Within Functional Limits',
  'Reduced Range of Motion (ROM)',
  'Muscle Weakness',
  'Impaired Coordination',
  'Increased Muscle Tone (Hypertonia)',
  'Spasticity',
  'Oedema/Swelling',
  'Structural Deformity',
  'Pain on Movement',
];

export const MobilityStatusOptions = [
  'Independent',
  'Prompting / Encouragement',
  'Staff Supervision',
  'Assistance x1 Staff',
  'Assistance x2 Staff',
  'Assistance x3 or More',
];
export const BedMobilityEquipmentOptions = [
  'Grab Rail',
  'Bed Pole / Monkey Bar',
  'Slide Sheet',
  'Electric Adjustable Bed',
  'Lifter (Full Hoist)',
  'Pressure Mattress',
  'Wedge / Positioning Aid',
];

export const ReferralsProfessionals = [
  'Physiotherapist',
  'Occupational Therapist',
  'Geriatrician',
  'Rehabilitation Physician',
  'Podiatrist',
  'Manual Handling Specialist',
  'Mobility Aid Supplier',
  'Falls Specialist Nurse',
];

export const ShortTermMobilityGoals = [
  'Resident will walk short distances daily with a 4WW and supervision.',
  'Resident will safely transfer from bed to chair with one staff assistance.',
  'Resident will use the call bell consistently before attempting to mobilise.',
  'Resident will build confidence during supervised transfers.',
  'Resident will participate in daily mobility exercises as tolerated.',
  'Resident will stand for dressing tasks with minimal support.',
  'Resident will demonstrate improved balance with physiotherapy input.',
  'Resident will follow verbal prompts during all transfers.',
];

export const LongTermMobilityGoals = [
  'Resident will mobilise independently with a 4WW for most daily routines over the next 3 months.',
  'Resident will perform all transfers with minimal or no assistance consistently within 2–3 months.',
  'Resident will use mobility aid correctly without staff prompts in all settings.',
  'Resident will walk longer distances with improved stamina as part of daily routine.',
  'Resident will maintain balance and lower limb strength through continued exercise participation.',
  'Resident will consistently use the call bell before mobilising to ensure safety.',
  'Resident will navigate indoor and outdoor areas of the facility with confidence.',
  'Resident will engage in therapy or mobility programs to prevent functional decline.',
];

export const LieToSitEquipmentOptions = [
  'Grab Rail',
  'Electric Adjustable Bed',
  'Lifter (Full Hoist)',
  'Overhead Hoist',
];

export const SitToStandEquipmentOptions = [
  '4ww',
  'FASF',
  'Wheelchair',
  'Grab Rail',
  'Transfer Belt',
  'Lifter (Full Hoist)',
  'Overhead Hoist',
  'Standing Hoist',
];

export const ChairToChiarEquipmentOptions = [
  '4ww',
  'FASF',
  'Wheelchair',
  'Grab Rail',
  'Wheelchair',
  'Transfer Belt',
  'Lifter (Full Hoist)',
  'Overhead Hoist',
  'Standing Hoist',
];

export const MobilityAidsEquipmentOptions = [
  '4ww',
  'FASF',
  'Wheelchair',
  'Grab Rail',
  'Walking Stick',
  'Wheelchair',
  'Transfer Belt',
  'Lifter (Full Hoist)',
  'Overhead Hoist',
  'Standing Hoist',
];

export const PlannedInteventions = [
  'Provide supervision and hands-on assistance during all transfers to ensure safe mobility.',
  'Encourage and support daily ambulation using prescribed mobility aid.',
  'Educate resident on safe and correct use of mobility aid during ambulation and transfers.',
  'Facilitate daily engagement in mobility-promoting activities (e.g., walks, exercises).',
  'Provide verbal prompts and physical cues to reinforce safe mobilisation techniques.',
  'Monitor for signs of fatigue, pain, or unsteadiness during mobility tasks.',
  'Ensure environment is free from obstacles and equipment is correctly positioned.',
  'Encourage use of call bell before attempting to move independently.',
];
