import { memo, useMemo } from 'react';
import { useFormikContext } from 'formik';

import { InputFieldWrapper, MyFormWrapper, MyInput } from '@/components';
import { type Form, type MiniNutritionalAssessment } from '@/interfaces';

import {
  AssessmentFields,
  MiniNutritionalAssessmentFormik,
  ScreeningFields,
} from './helpers';

export default function MiniNutritionAssessment({
  isViewMode,
}: {
  isViewMode: boolean;
}) {
  const {
    values: { data: values },
  } = useFormikContext<Form<MiniNutritionalAssessment>>();
  return (
    <div className="flex flex-col gap-4">
      <div>
        <MyInput
          isViewMode={isViewMode}
          isRequired
          name="date"
          inputType="date"
          label="Date of activity"
        />
      </div>
      <ScreeningSecton
        isViewMode={isViewMode}
        bmi_category={values?.bmi_category}
        food_intake_decline={values?.food_intake_decline}
        mobility={values?.mobility}
        neuropsychological_problems={values?.neuropsychological_problems}
        psychological_stress={values?.psychological_stress}
        weight_loss_last_3_months={values?.weight_loss_last_3_months}
      />
      <AssessmentSection isViewMode={isViewMode} values={values} />
    </div>
  );
}

// Screening section
const ScreeningSecton = memo(
  ({
    bmi_category,
    food_intake_decline,
    mobility,
    neuropsychological_problems,
    psychological_stress,
    weight_loss_last_3_months,
    isViewMode,
  }: {
    food_intake_decline?: MiniNutritionalAssessment['food_intake_decline'];
    weight_loss_last_3_months?: MiniNutritionalAssessment['weight_loss_last_3_months'];
    mobility?: MiniNutritionalAssessment['mobility'];
    psychological_stress?: MiniNutritionalAssessment['psychological_stress'];
    neuropsychological_problems?: MiniNutritionalAssessment['neuropsychological_problems'];
    bmi_category?: MiniNutritionalAssessment['bmi_category'];
    isViewMode: boolean;
  }) => {
    const TotalScore = useMemo(() => {
      return [
        bmi_category,
        food_intake_decline,
        mobility,
        neuropsychological_problems,
        psychological_stress,
        weight_loss_last_3_months,
      ].reduce((pre: number, curr) => {
        if (typeof curr == 'number') {
          pre = pre + curr;
        }
        return pre;
      }, 0);
    }, [
      bmi_category,
      food_intake_decline,
      mobility,
      neuropsychological_problems,
      psychological_stress,
      weight_loss_last_3_months,
    ]);

    const decodeLabel = (() => {
      if (TotalScore <= 7) {
        return 'Malnourished';
      } else if (TotalScore >= 8 && TotalScore <= 11) {
        return 'At risk of malnutrition';
      } else if (TotalScore >= 12 && TotalScore <= 14) {
        return 'Normal nutrition status';
      } else {
        ('Unlabeled');
      }
    })();

    return (
      <MyFormWrapper title="Screening">
        <div className="flex flex-col gap-4">
          {ScreeningFields?.map((values, key) => {
            return (
              <InputFieldWrapper key={key}>
                <MyInput
                  isViewMode={isViewMode}
                  isRequired
                  inputType="select"
                  name={values?.name}
                  label={`${String.fromCharCode(65 + key)}. ${values?.label}`}
                  options={values?.options?.map((e) => ({
                    label: `${e?.label} (${e?.value} points)`,
                    value: e?.value,
                  }))}
                />
              </InputFieldWrapper>
            );
          })}
          <div className="flex flex-col gap-2 rounded-md bg-green-100 p-4">
            <div className="flex items-center justify-between">
              <span>Total Score (0-14): </span>
              <b>
                {TotalScore} ({decodeLabel})
              </b>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span>
                <span className="font-medium">Normal nutritional status:</span>{' '}
                12-14
              </span>
              <span>
                <span className="font-medium">At risk of malnutrition:</span>{' '}
                8-11
              </span>
              <span>
                <span className="font-medium">Malnourished:</span> 0-17
              </span>
            </div>
          </div>
        </div>
      </MyFormWrapper>
    );
  }
);

// Assessment section
const AssessmentSection = memo(
  ({
    values,
    isViewMode,
  }: {
    values: Partial<MiniNutritionalAssessment>;
    isViewMode: boolean;
  }) => {
    const exisitingFormCount = ScreeningFields?.length;
    const currentFormCount = exisitingFormCount + AssessmentFields?.length;
    const AssessmentScore = useMemo(() => {
      const protineInTakeCount = (() => {
        const trueLength = [
          values?.protein_intake?.dairy,
          values?.protein_intake?.legumes,
          values?.protein_intake?.meat_daily,
        ]?.filter(Boolean)?.length;
        return trueLength <= 1 ? 0 : trueLength == 2 ? 0.5 : 1;
      })();
      return [
        values?.calf_circumference,
        values?.fluid_intake_per_day,
        values?.fruits_vegetables_daily,
        values?.health_status_comparison,
        values?.lives_independently,
        values?.meals_per_day,
        values?.mid_arm_circumference,
        values?.mode_of_feeding,
        values?.pressure_sores_skin_ulcers,
        values?.self_view_of_nutritional_status,
        values?.takes_3_plus_prescriptions,
        protineInTakeCount,
      ].reduce((pre: number, curr) => {
        if (typeof curr == 'number') {
          pre = pre + curr;
        }
        return pre;
      }, 0);
    }, [values]);

    const ScreeningScore = useMemo(() => {
      return [
        values?.bmi_category,
        values?.food_intake_decline,
        values?.mobility,
        values?.neuropsychological_problems,
        values?.psychological_stress,
        values?.weight_loss_last_3_months,
      ].reduce((pre: number, curr) => {
        if (typeof curr == 'number') {
          pre = pre + curr;
        }
        return pre;
      }, 0);
    }, [values]);

    const TotalScore = AssessmentScore + ScreeningScore;

    const decodeLabel = (() => {
      if (TotalScore < 17) {
        return 'Malnourished';
      } else if (TotalScore >= 17 && TotalScore <= 23.5) {
        return 'At risk of malnutrition';
      } else if (TotalScore >= 24 && TotalScore <= 30) {
        return 'Normal nutrition status';
      } else {
        ('Unlabeled');
      }
    })();

    return (
      <MyFormWrapper title="Assessment">
        <div className="flex flex-col gap-4">
          {AssessmentFields?.map((values, key) => {
            return (
              <InputFieldWrapper key={key}>
                <MyInput
                  isViewMode={isViewMode}
                  isRequired
                  inputType="select"
                  name={values?.name}
                  label={`${String.fromCharCode(65 + exisitingFormCount + key)}. ${values?.label}`}
                  options={values?.options?.map((e) => ({
                    label: `${e?.value} = ${e?.label}`,
                    value: e?.value,
                  }))}
                />
              </InputFieldWrapper>
            );
          })}
          <InputFieldWrapper>
            <div className="flex flex-col gap-2">
              <span>
                {String.fromCharCode(currentFormCount + 65)}. Selected
                consumption markers for protein intake
              </span>
              <div className="flex flex-col gap-2">
                <MyInput
                  isRequired
                  inputType="radio"
                  radioOptions={[
                    {
                      label: 'Yes',
                      value: true,
                    },
                    {
                      label: 'No',
                      value: false,
                    },
                  ]}
                  name={'data.protein_intake.dairy'}
                  label={
                    'At least one serving of dairy products(milk, cheese, yoghurt) per day'
                  }
                />
                <MyInput
                  isRequired
                  inputType="radio"
                  radioOptions={[
                    {
                      label: 'Yes',
                      value: true,
                    },
                    {
                      label: 'No',
                      value: false,
                    },
                  ]}
                  name={'data.protein_intake.legumes'}
                  label={'Two or more servings of legumes or eggs per week'}
                />
                <MyInput
                  isRequired
                  inputType="radio"
                  radioOptions={[
                    {
                      label: 'Yes',
                      value: true,
                    },
                    {
                      label: 'No',
                      value: false,
                    },
                  ]}
                  name={'data.protein_intake.meat_daily'}
                  label={'Meat, fish or poultry every day'}
                />
              </div>
            </div>
          </InputFieldWrapper>
          <div className="rounded-md bg-green-100 p-4">
            <div className="flex items-center justify-between">
              <span>Assessment (max. 16 points)</span>
              <b>{AssessmentScore}</b>
            </div>
            <div className="flex items-center justify-between">
              <span>Screening score</span>
              <b>{ScreeningScore}</b>
            </div>
            <div className="mt-2 flex items-center justify-between border-t pt-2">
              <span>Total Assessment (max. 20 points)</span>
              <b>
                {TotalScore} ({decodeLabel})
              </b>
            </div>
            <div className="mt-2 flex items-center gap-4 text-sm">
              <span>
                <span className="font-medium">Normal nutritional status:</span>{' '}
                24-30
              </span>
              <span>
                <span className="font-medium">At risk of malnutrition:</span>{' '}
                17-23.5
              </span>
              <span>
                <span className="font-medium">Malnourished:</span> Less than 17
              </span>
            </div>
          </div>
        </div>
      </MyFormWrapper>
    );
  }
);

export { MiniNutritionalAssessmentFormik };
