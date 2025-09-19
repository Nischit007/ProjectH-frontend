import * as yup from 'yup';
import type { BehaviourSupportPlanForm, Form } from '@/interfaces';

export const BehaviourSupportPlanFormik = {
  initialValues: (values?: Form<BehaviourSupportPlanForm>) => {
    return {
      date: values?.date || new Date(),
      data: {
        person_description: values?.data?.person_description,
        behaviour_info: {
          description: values?.data?.behaviour_info?.description,
          occurance: {
            date: values?.data?.behaviour_info?.occurance?.date,
            duration: values?.data?.behaviour_info?.occurance?.duration,
            adverse_consequences:
              values?.data?.behaviour_info?.occurance?.adverse_consequences ||
              [],
            related_incidents:
              values?.data?.behaviour_info?.occurance?.related_incidents || [],
            warning_signs_triggers:
              values?.data?.behaviour_info?.occurance?.warning_signs_triggers ||
              [],
          },
        },
        care_strategies: {
          best_practice_strategies:
            values?.data?.care_strategies?.best_practice_strategies || [],
          effectiveness_of_strategies:
            values?.data?.care_strategies?.effectiveness_of_strategies || [],
          record_of_monitoring:
            values?.data?.care_strategies?.record_of_monitoring || [],
          other_strategies_used:
            values?.data?.care_strategies?.other_strategies_used || [],
          other_strategies_considered:
            values?.data?.care_strategies?.other_strategies_considered || [],
        },
        restrictive_practice_info: {
          how_used: values?.data?.restrictive_practice_info?.how_used,
          start_date: values?.data?.restrictive_practice_info?.start_date,
          start_date_description:
            values?.data?.restrictive_practice_info?.start_date_description ||
            [],
          duration: values?.data?.restrictive_practice_info?.duration,
          duration_per_occasion:
            values?.data?.restrictive_practice_info?.duration_per_occasion,
          intended_outcome:
            values?.data?.restrictive_practice_info?.intended_outcome || [],
          is_outcome_achieved:
            values?.data?.restrictive_practice_info?.is_outcome_achieved || [],
          new_care_needs:
            values?.data?.restrictive_practice_info?.new_care_needs || [],
          monitoring_method:
            values?.data?.restrictive_practice_info?.monitoring_method || [],
          escalation_method:
            values?.data?.restrictive_practice_info?.escalation_method || [],
          ongoing_need:
            values?.data?.restrictive_practice_info?.ongoing_need || false,
          on_going_need_description:
            values?.data?.restrictive_practice_info
              ?.on_going_need_description || [],
          can_medication_be_reduced_or_stopped:
            values?.data?.restrictive_practice_info
              ?.can_medication_be_reduced_or_stopped || false,
          can_medication_be_reduced_or_stopped_description:
            values?.data?.restrictive_practice_info
              ?.can_medication_be_reduced_or_stopped_description || [],
        },
        consultation: values?.data?.consultation,
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const behaviourDurationOptions = [
  'Less than 5 minutes',
  '5–15 minutes',
  '15–30 minutes',
  '30–45 minutes',
  '45–60 minutes (Up to 1 hour)',
  '1 hour or more',
];

export const adverseConsequences: string[] = [
  'Harm to self (e.g. injury, self-harm action)',
  'Harm to others (e.g. physical contact, injury)',
  'Emotional distress to self',
  'Emotional distress to others (e.g. staff, peers, family)',
  'Property or environmental damage',
  'Disruption to care tasks or routines (e.g. refused meals, hygiene tasks paused)',
  'Social withdrawal or exclusion following the event',
  'Breakdown in relationships (e.g. staff refusing to engage, family impacted)',
  'Escalation requiring restrictive practices (e.g. physical intervention, PRN used)',
  'Increased supervision or support needs post-event',
];

export const relatedIncidents: string[] = [
  'Physical aggression (e.g. hitting, kicking, pushing)',
  'Verbal aggression (e.g. yelling, threats, swearing)',
  'Property damage (e.g. breaking objects, throwing items)',
  'Self-harm behaviour (e.g. hitting self, biting, cutting)',
  'Attempted or actual absconding (e.g. trying to leave the premises)',
  'Refusal of care or activities (e.g. refusing medication, meals, personal care)',
  'Withdrawal or shutdown (e.g. non-responsiveness, isolating)',
  'Inappropriate social behaviour (e.g. sexually inappropriate acts, offensive gestures)',
  'Threatening behaviour (e.g. verbal threats, posturing)',
  'Emotional outburst (e.g. intense crying, screaming, pacing)',
  'Non-compliance with safety instructions (e.g. ignoring redirection, emergency procedures)',
];

export const warningSignsTriggers: string[] = [
  'Loud noise or overstimulation',
  'Change in routine or environment',
  'Unfamiliar people or surroundings',
  'Feeling misunderstood or ignored',
  'Denied requests or being told "no"',
  'Lack of choice or control',
  'Pain, discomfort, or feeling unwell',
  'Fatigue, hunger, or thirst',
  'Pacing, restlessness, or agitation',
];

export const careStrategies: string[] = [
  'Offer choices and support decision-making',
  'Use calm, consistent, and respectful communication',
  'Maintain structured routines and predictability',
  'Provide advance warning of any changes',
  'Use quiet spaces or reduce environmental stressors',
  'Provide reassurance and emotional validation',
  'Allow extra time and space for regulation',
  'Redirect to meaningful or preferred activities',
  'Address physical discomfort, pain, hunger, or fatigue',
];

export const effectivenessLevels: string[] = [
  'Consistently effective — behaviour reduced or prevented',
  'Partially effective — some reduction in behaviour',
  'Temporarily effective — short-term impact only',
  'Ineffective — no change in behaviour',
  'Counterproductive — behaviour escalated',
  'Not trialled yet',
];

export const monitoringOutcomes: string[] = [
  'Frequency of behaviour reduced',
  'Intensity of behaviour reduced',
  'Duration of behaviour reduced',
  'No significant change observed',
  'Increase in frequency/intensity/duration',
  'Ongoing staff observation and data collection',
  'Behaviour tracking chart/log used',
  'Monitoring not yet commenced',
];

export const alternativeStrategies: string[] = [
  'Sensory tools or sensory regulation activities',
  'Distraction techniques or diversions',
  'Increased engagement with preferred staff',
  'Movement breaks, walks, or physical activity',
  'Voluntary withdrawal to a quiet or safe space',
  'Use of visual supports, schedules, or prompts',
  'Breathing techniques, mindfulness, or calming strategies',
  'Problem-solving conversations or debriefs',
];

export const otherConsideredStrategies: string[] = [
  'Environmental modifications (e.g. lighting, noise reduction)',
  'Increasing staffing support during key times',
  'Adjusting or simplifying tasks and expectations',
  'Adding structured sensory breaks to the day',
  'Enhancing communication methods (e.g. visual schedules)',
  'Seeking specialist advice (e.g. OT, psychologist, speech therapist)',
  'Medical review (e.g. pain management, medication check)',
  'Introducing peer supports or buddy systems',
];

export const restrictivePracticeTriggers: string[] = [
  'Only as a last resort to prevent harm',
  'When all least-restrictive strategies have been attempted',
  'During episodes of severe aggression',
  'During episodes of self-harm behaviour',
  'When there is an immediate risk of harm to self or others',
  'For a specific task or situation (e.g. personal care, transport)',
  'Time-limited application (e.g. maximum of 5 minutes)',
  'Under direct supervision of trained staff',
  "In line with the person's safety and dignity",
];

export const restrictivePracticeDuration: string[] = [
  'Recently introduced (within the last month)',
  'In place for several months',
  'In use for over a year',
  'Introduced following a specific incident',
  'Implemented after specialist recommendation',
  'Started during crisis management',
];

export const restrictiveDurationOnEachOccasionOptions: string[] = [
  'Less than 1 minute',
  '1–5 minutes',
  '5–10 minutes',
  '10–15 minutes',
  '15–30 minutes',
  'Up to 1 hour (60 minutes)',
  'Until the person is calm/safe',
  'Until the risk of harm reduces',
  'As per guideline or policy limit',
];

export const restrictivePracticefrequencyOptions: string[] = [
  'Rarely (less than once a month)',
  'Occasionally (1–3 times per month)',
  'Weekly (1–2 times per week)',
  'Frequently (3–5 times per week)',
  'Daily (once per day)',
  'Multiple times per day',
  'Only during specific high-risk situations',
  'Only as a last resort when all other strategies fail',
  'Not currently in use (authorised but not required)',
];

export const restrictivePracticeIntendedOutcomes: string[] = [
  'Prevent injury to self',
  'Prevent injury to others',
  'Maintain safety during high-risk situations',
  'Reduce immediate risk of property damage',
  'De-escalate aggressive or harmful behaviours',
  'Support completion of essential care tasks (e.g. hygiene, medical treatment)',
  'Maintain safety during transport or transitions',
  'Provide short-term containment while implementing positive strategies',
  'Minimise distress to self or others during incidents',
];

export const outcomeAssessment: string[] = [
  'Yes — outcome consistently achieved',
  'Yes — outcome partially achieved',
  'Sometimes — varies depending on situation',
  'No — not achieving intended outcome',
  'Not clear — requires further monitoring',
  'Under review — outcome assessment ongoing',
];

export const newCareNeeds: string[] = [
  'Monitoring for physical health impacts (e.g. skin integrity, mobility issues, sedation effects)',
  'Monitoring for emotional distress or psychological impact (e.g. anxiety, fear, withdrawal)',
  'Cognitive changes (e.g. confusion, drowsiness, reduced alertness) following restraint use',
  'Changes in mood or behaviour following restraint (e.g. agitation, withdrawal)',
  'Increased need for trauma-informed emotional support or reassurance',
  'Additional supervision or safety checks post-restrictive practice',
  'Adjustments to environment or routine to support recovery after restraint (e.g. calming space, rest periods)',
  'Medical monitoring (e.g. for side effects of medication, sedation, dehydration)',
  'Additional staff support or increased staffing temporarily after restraint',
  'No new care needs identified',
];

export const monitoringAndEscalation: string[] = [
  'Behaviour incident records/logs completed after each use',
  'Restrictive practice usage logs maintained (e.g. time, duration, staff involved)',
  'Daily or shift-based monitoring by support staff',
  'Regular clinical or behaviour practitioner review',
  'Data collection on frequency, duration, and outcomes',
  'Monitoring of physical health, well-being, and side effects',
  'Monitoring of emotional and psychological impact post-incident',
  'Family, guardian, or advocate informed and involved in reviews',
  'Internal audits by management or behaviour support practitioner',
  'Scheduled behaviour support plan reviews (e.g. monthly, quarterly)',
  'Reports submitted to relevant safeguarding bodies',
];

export const escalationSteps: string[] = [
  'Consult team leader/supervisor',
  'Consult behaviour support practitioner',
  'Consult general practitioner (GP)',
  'Consult clinical lead or health professional',
  'Consult family, guardian, or advocate',
  'Escalate to senior management',
  'Report to safeguarding bodies',
  'Trigger urgent behaviour support plan review',
  'Document in incident and restrictive practice logs',
];

export const ongoingNeedReasons: string[] = [
  'Ongoing risk of harm to self',
  'Ongoing risk of harm to others',
  'Behaviour poses a serious safety risk',
  'Other strategies trialled but not fully effective',
  'Restrictive practice supports completion of essential care tasks',
  'Required to maintain safety during high-risk situations',
  'Supports management of severe medical or psychiatric conditions',
  'Restrictive practice is part of a short-term stabilisation plan',
  'Pending implementation or effectiveness of alternative strategies',
];

export const medicationReductionReasons: string[] = [
  'Behaviour has reduced or stabilised',
  'Alternative positive strategies are effective',
  'No recent incidents requiring medication',
  'Person is more able to self-regulate',
  'GP/psychiatrist supports gradual reduction',
  'Trial reduction already planned/in progress',
  'Medication review recommends step-down',
  'Reduction aligns with the behaviour support plan goals',
];

export const medicationContinuationReasons: string[] = [
  'Ongoing risk of harm to self or others',
  'Behaviour remains severe or high-risk',
  'Reduction may compromise safety',
  'Underlying medical/psychiatric condition requires continued use',
  'Alternative strategies not yet fully effective',
  'GP/psychiatrist advises continuation',
  'Trial reduction attempted but unsuccessful',
  'Medication needed for crisis management or acute episodes',
];
