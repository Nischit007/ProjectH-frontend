import * as yup from 'yup';
import type { FallRisk, Form } from '@/interfaces';

export const FallRiskFormik = {
  fallHistoryValues: (
    values?: NonNullable<FallRisk['fall_history']>[number]
  ) => {
    return {
      fall_type: values?.fall_type,
      how: values?.how,
      last_fall: values?.last_fall,
      where: values?.where,
    };
  },
  initialValues: (values?: Form<FallRisk>) => {
    return {
      date: values?.data?.date || new Date(),
      data: {
        recent_falls: values?.data?.recent_falls,
        medications: values?.data?.medications,
        psychological: values?.data?.psychological,
        cognitive_status: values?.data?.cognitive_status,

        //   risk factor
        vision: values?.data?.vision,
        transfers: values?.data?.transfers,
        mobility: values?.data?.mobility,
        behaviours: values?.data?.behaviours,
        activities_of_daily_living: values?.data?.activities_of_daily_living,
        environment: values?.data?.environment,
        nutrition: values?.data?.nutrition,
        continence: values?.data?.continence,
        other: values?.data?.other,

        // fall history
        fall_history: values?.data?.fall_history || [],

        // action plan
        strategies: values?.data?.strategies || [],
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const fallRiskFields = [
  {
    key: 'data.recent_falls',
    label: 'Recent Falls',
    options: [
      {
        value: 2,
        label: 'none in last 12 months (2 points)',
      },
      {
        value: 4,
        label: 'one or more between 3 and 12 months ago (4 points)',
      },
      {
        value: 6,
        label: 'one or more in last 3 months (6 points)',
      },
      {
        value: 8,
        label:
          'one or more in last 3 months whilst inpatient / resident (8 points)',
      },
    ],
  },
  {
    key: 'data.medications',
    label:
      'MEDICATIONS (Sedatives, Anti-Depressants Anti-Parkinson’s, Diuretics Anti-hypertensives, hypnotics)',
    options: [
      {
        value: 1,
        label: 'not taking any of these (1 points)',
      },
      {
        value: 2,
        label: 'taking one (2 points) ',
      },
      {
        value: 3,
        label: 'taking two (3 points) ',
      },
      {
        value: 4,
        label: 'taking more than two (4 points)',
      },
    ],
  },
  {
    key: 'data.psychological',
    label:
      'Psychological (Anxiety, Depression Cooperation, Insight or Judgement esp. re mobility )',
    options: [
      { value: 1, label: 'does not appear to have any of these (1 point)' },
      { value: 2, label: 'appears mildly affected by one or more (2 points)' },
      {
        value: 3,
        label: 'appears moderately affected by one or more (3 points)',
      },
      {
        value: 4,
        label: 'appears severely affected by one or more (4 points)',
      },
    ],
  },
  {
    key: 'data.cognitive_status',
    label: 'Cognitive status (AMTS: Hodkinson Abbreviated Mental Test Score)',
    options: [
      {
        value: 1,
        label: 'intact OR AMTS 9 or 10 / 10 (1 point) ',
      },
      {
        value: 2,
        label: 'mildly impaired or AMTS 7-8 (2 points) ',
      },
      {
        value: 3,
        label: 'mod impaired or AMTS 5-6 (3 points)',
      },
      {
        value: 4,
        label: 'severely impaired or AMTS 4 or less  (4 points)',
      },
    ],
  },
];

export const RiskFactorFields = [
  {
    label:
      'Vision: Reports / observed difficulty seeing - objects / signs / finding way around',
    key: 'data.vision',
  },
  {
    label:
      'Mobility: Mobility status unknown or appears unsafe / impulsive / forgets gait aid',
    key: 'data.mobility',
  },
  {
    label:
      'Transfers: Transfer status unknown or appears unsafe ie. over-reaches, impulsive ',
    key: 'data.transfers',
  },
  {
    label:
      'Behaviours: Observed or reported agitation, confusion, disorientation/Difficulty following instructions or non-compliant (observed or known)',
    key: 'data.behaviours',
  },
  {
    label:
      'Activities of Daily Living (A.D.L’s): Observed risk-taking behaviours, or reported from referrer / previous facility / Observed unsafe use of equipment/ Unsafe footwear / inappropriate clothing',
    key: 'data.activities_of_daily_living',
  },
  {
    label:
      'Environment: Difficulties with orientation to environment i.e. areas between bed / bathroom / dining room',
    key: 'data.environment',
  },
  {
    label: 'Nutrition: Underweight / low appetite',
    key: 'data.nutrition',
  },
  {
    label: 'Continence: Reported or known urgency / nocturia / accidents',
    key: 'data.continence',
  },
];
