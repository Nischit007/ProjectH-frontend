import * as yup from 'yup';
import type { Form, MiniNutritionalAssessment } from '@/interfaces';

export const MiniNutritionalAssessmentFormik = {
  initialValues: (values?: Form<MiniNutritionalAssessment>) => {
    return {
      date: values?.date || new Date(),
      data: {
        food_intake_decline: values?.data?.food_intake_decline,
        weight_loss_last_3_months: values?.data?.weight_loss_last_3_months,
        mobility: values?.data?.mobility,
        psychological_stress: values?.data?.psychological_stress,
        neuropsychological_problems: values?.data?.neuropsychological_problems,
        bmi_category: values?.data?.bmi_category,

        lives_independently: values?.data?.lives_independently,
        takes_3_plus_prescriptions: values?.data?.takes_3_plus_prescriptions,
        pressure_sores_skin_ulcers: values?.data?.pressure_sores_skin_ulcers,

        meals_per_day: values?.data?.meals_per_day,

        protein_intake: {
          dairy: values?.data?.protein_intake?.dairy ?? false,
          legumes: values?.data?.protein_intake?.legumes ?? false,
          meat_daily: values?.data?.protein_intake?.meat_daily ?? false,
        },

        fruits_vegetables_daily: values?.data?.fruits_vegetables_daily,
        fluid_intake_per_day: values?.data?.fluid_intake_per_day,
        mode_of_feeding: values?.data?.mode_of_feeding,
        self_view_of_nutritional_status:
          values?.data?.self_view_of_nutritional_status,
        health_status_comparison: values?.data?.health_status_comparison,

        mid_arm_circumference: values?.data?.mid_arm_circumference,
        calf_circumference: values?.data?.calf_circumference,
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const ScreeningFields = [
  {
    label:
      'Has food intake declined over the past 3 months due to loss of appetite, digestive problems, chewing or swallowing difficulties?',
    name: 'data.food_intake_decline',
    options: [
      { label: 'Severe decrease in food intake', value: 0 },
      { label: 'Moderate decrease in food intake', value: 1 },
      { label: 'No decrease in food intake', value: 2 },
    ],
  },
  {
    label: 'Weight loss during last 3 months',
    name: 'data.weight_loss_last_3_months',
    options: [
      { label: 'Weight loss > 3kg (6.6 lbs)', value: 0 },
      { label: 'Does not know', value: 1 },
      { label: 'Weight loss between 1 and 3kg', value: 2 },
      { label: 'No weight loss', value: 3 },
    ],
  },
  {
    label: 'Mobility',
    name: 'data.mobility',
    options: [
      { label: 'Bed or chair bound', value: 0 },
      { label: 'Able to get out of bed/chair but does not go out', value: 1 },
      { label: 'Goes out', value: 2 },
    ],
  },
  {
    label:
      'Has suffered psychological stress or acute disease in the past 3 months?',
    name: 'data.psychological_stress',
    options: [
      { label: 'Yes', value: 0 },
      { label: 'No', value: 2 },
    ],
  },
  {
    label: 'Neuropsychological problems',
    name: 'data.neuropsychological_problems',
    options: [
      { label: 'Severe dementia or depression', value: 0 },
      { label: 'Mild dementia', value: 1 },
      { label: 'No psychological problems', value: 2 },
    ],
  },
  {
    label: 'Body Mass Index (BMI) = weight in kg / (height in m)2',
    name: 'data.bmi_category',
    options: [
      { label: 'BMI < 19', value: 0 },
      { label: 'BMI 19 to <21', value: 1 },
      { label: 'BMI 21 to <23', value: 2 },
      { label: 'BMI ≥ 23', value: 3 },
    ],
  },
];

export const AssessmentFields = [
  {
    label: 'Lives independently (not nursing home/hospital)',
    name: 'data.lives_independently',
    options: [
      { label: 'Yes', value: 1 },
      { label: 'No', value: 0 },
    ],
  },
  {
    label: 'Takes more than 3 prescription drugs per day',
    name: 'data.takes_3_plus_prescriptions',
    options: [
      { label: 'Yes', value: 0 },
      { label: 'No', value: 1 },
    ],
  },
  {
    label: 'Pressure sores or skin ulcers',
    name: 'data.pressure_sores_skin_ulcers',
    options: [
      { label: 'Yes', value: 0 },
      { label: 'No', value: 1 },
    ],
  },
  {
    label: 'How many full meals does the patient eat daily?',
    name: 'data.meals_per_day',
    options: [
      { label: '1 meal', value: 0 },
      { label: '2 meals', value: 1 },
      { label: '3 meals', value: 2 },
    ],
  },
  {
    label: 'Consumes two or more servings of fruit/vegetables daily',
    name: 'data.fruits_vegetables_daily',
    options: [
      { label: 'No', value: 0 },
      { label: 'Yes', value: 1 },
    ],
  },
  {
    label:
      'How much fluid (water, juice, coffee, tea, milk...) is consumed per day?',
    name: 'data.fluid_intake_per_day',
    options: [
      { label: 'Less than 3 cups', value: 0 },
      { label: '3 to 5 cups', value: 0.5 },
      { label: 'More than 5 cups', value: 1 },
    ],
  },
  {
    label: 'Mode of feeding',
    name: 'data.mode_of_feeding',
    options: [
      { label: 'Unable to eat without assistance', value: 0 },
      { label: 'Self-fed with some difficulty', value: 1 },
      { label: 'Self-fed without any problem', value: 2 },
    ],
  },
  {
    label: 'Self view of nutritional status',
    name: 'data.self_view_of_nutritional_status',
    options: [
      { label: 'Views self as being malnourished', value: 0 },
      { label: 'Uncertain of nutritional state', value: 1 },
      { label: 'Views self as having no nutritional problem', value: 2 },
    ],
  },
  {
    label:
      'In comparison with other people of the same age, how does the patient consider his / her health status?',
    name: 'data.health_status_comparison',
    options: [
      { label: 'Not as good', value: 0 },
      { label: 'Does not know', value: 0.5 },
      { label: 'As good', value: 1 },
      { label: 'Better', value: 2 },
    ],
  },
  {
    label: 'Mid-arm circumference (MAC in cm)',
    name: 'data.mid_arm_circumference',
    options: [
      { label: 'MAC < 21 cm', value: 0 },
      { label: 'MAC 21 to 22 cm', value: 0.5 },
      { label: 'MAC > 22 cm', value: 1 },
    ],
  },
  {
    label: 'Calf circumference (CC in cm)',
    name: 'data.calf_circumference',
    options: [
      { label: 'CC < 31 cm', value: 0 },
      { label: 'CC ≥ 31 cm', value: 1 },
    ],
  },
];
