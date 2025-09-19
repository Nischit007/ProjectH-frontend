import { memo, useState } from 'react';
import { Form, Formik, useFormikContext } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import {
  AppIcon,
  BowelContinenceStatus,
  BowelOdour,
  BowelQuantity,
  BowelUrgency,
  BowelColor,
  BowelType,
  type IBowel,
} from '@/interfaces';
import { BowelRecordFormik, BowelTypeOptions } from './helpers';

export default function EditBowelRecord() {
  const [open, setOpen] = useState(false);

  const onSubmit = () => {};
  return (
    <>
      <MyButton
        iconType={AppIcon.ADD}
        size="middle"
        color="primary"
        onClick={() => setOpen(true)}
        name="New Record"
      />
      {open && (
        <MyModal onCancel={() => setOpen(false)} title="Add Bowel Record">
          <Formik
            onSubmit={onSubmit}
            initialValues={BowelRecordFormik.initialValues()}
            validationSchema={BowelRecordFormik.validationSchema}
          >
            {({ values }) => {
              return (
                <Form className="flex flex-col gap-4">
                  <MyInput
                    inputSize="middle"
                    isRequired
                    name="date"
                    label="Date"
                    inputType="date"
                  />
                  <Bowel isBowelOpened={values?.bowel_opened_today} />
                  <MyInput
                    inputSize="middle"
                    isRequired
                    name="notes"
                    placeholder="E.g., any discomfort, straining, unusual appearance, assistance required."
                    label="Additional notes"
                    inputType="text-area"
                  />
                  <FormSubmitButton
                    discardButton={{
                      onClick: () => setOpen(false),
                    }}
                  />
                </Form>
              );
            }}
          </Formik>
        </MyModal>
      )}
    </>
  );
}

const Bowel = memo(({ isBowelOpened }: { isBowelOpened: boolean }) => {
  const { setFieldValue } = useFormikContext<IBowel>();
  return (
    <div className="flex flex-col gap-2">
      <MyInput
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
        label="Bowel Opened Today?"
        name="bowel_opened_today"
      />
      {isBowelOpened && (
        <>
          <MyInput
            inputType="select"
            isRequired
            options={[
              {
                label: 'Continent',
                value: BowelContinenceStatus.CONTINENT,
              },
              {
                label: 'Bowel Opened on Bedpan',
                value: BowelContinenceStatus.BOWEL_OPENED_ON_BEDPAN,
              },
              {
                label: 'Incontinence of Faeces',
                value: BowelContinenceStatus.INCONTINENCE_OF_FAECES,
              },
              {
                label: 'Bowel Opened During Scheduled Toileting',
                value:
                  BowelContinenceStatus.BOWEL_OPENED_DURING_SCHEDULED_TOILETING,
              },
              {
                label: 'Incontinence into Pad/Brief',
                value: BowelContinenceStatus.INCONTINENCE_INTO_PAD_BRIEF,
              },
              {
                label: 'Incontinence in Bed/Clothing',
                value: BowelContinenceStatus.INCONTINENCE_IN_BED_CLOTHING,
              },
              {
                label: 'Other',
                value: BowelContinenceStatus.OTHER,
              },
            ]}
            placeholder="Select Continence Status"
            label="Continence Status"
            name="continence_status"
          />

          <MyInput
            inputType="select"
            onChange={() => {
              setFieldValue('classification', '');
            }}
            isRequired
            options={[
              {
                label: 'Constipation',
                value: BowelType.CONSTIPATION,
              },
              {
                label: 'Normal',
                value: BowelType.NORMAL,
              },
              {
                label: 'Diarrhea',
                value: BowelType.DIARRHEA,
              },
            ]}
            placeholder="Select Type Of Bowel Movement"
            label="Type Of Bowel Movement"
            name="type"
          />
          <BowelTypeInput />

          <MyInput
            inputType="select"
            isRequired
            options={[
              {
                label: ' Less than ¼ cup',
                value: BowelQuantity.LESS_THAN_QUARTER_CUP,
              },
              {
                label: '¼ cup',
                value: BowelQuantity.QUARTER_CUP,
              },
              {
                label: '½ cup',
                value: BowelQuantity.HALF_CUP,
              },
              {
                label: '¾ cup',
                value: BowelQuantity.THREE_QUARTER_CUP,
              },
              {
                label: '1 cup',
                value: BowelQuantity.ONE_CUP,
              },
              {
                label: '1½ cups',
                value: BowelQuantity.ONE_AND_HALF_CUPS,
              },
              {
                label: '2 cups or more',
                value: BowelQuantity.TWO_CUPS_OR_MORE,
              },
            ]}
            placeholder="Select Quantity"
            label="Quantity"
            name="quantity"
          />

          <MyInput
            inputType="select"
            isRequired
            options={[
              {
                label: 'Brown',
                value: BowelColor.BROWN,
              },
              {
                label: 'Black',
                value: BowelColor.BLACK,
              },
              {
                label: 'Green',
                value: BowelColor.GREEN,
              },
              {
                label: 'Red',
                value: BowelColor.RED,
              },
              {
                label: 'Pale',
                value: BowelColor.PALE,
              },
            ]}
            placeholder="Select Color"
            label="Color"
            name="color"
          />

          <MyInput
            inputType="select"
            isRequired
            options={[
              {
                label: 'Normal',
                value: BowelOdour.NORMAL,
              },
              {
                label: 'Foul',
                value: BowelOdour.FOUL,
              },
              {
                label: 'Strong',
                value: BowelOdour.STRONG,
              },
              {
                label: 'Unusually Offensive',
                value: BowelOdour.UNUSUALLY_OFFENSIVE,
              },
              {
                label: 'Other',
                value: BowelOdour.OTHER,
              },
            ]}
            placeholder="Select Odour"
            label="Odour"
            name="odour"
          />

          <MyInput
            inputType="select"
            isRequired
            options={[
              {
                label: 'Normal',
                value: BowelUrgency.NONE,
              },
              {
                label: 'Foul',
                value: BowelUrgency.MILD,
              },
              {
                label: 'Strong',
                value: BowelUrgency.MODERATE,
              },
              {
                label: 'Unusually Offensive',
                value: BowelUrgency.SEVERE,
              },
              {
                label: 'Other',
                value: BowelUrgency.ACCIDENTAL,
              },
            ]}
            placeholder="Select Urgency"
            label="Urgency"
            name="urgency"
          />
        </>
      )}
    </div>
  );
});

const BowelTypeInput = () => {
  const { values, setFieldValue } = useFormikContext<IBowel>();
  const bowelType = BowelTypeOptions[values?.type];
  if (!bowelType?.length) return <></>;
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm">
        Bowel Type <span className="text-red-500">*</span>
      </span>
      <div className="flex flex-col gap-2">
        {bowelType?.map((e, key) => {
          const isSelected = values?.classification == e?.label;
          return (
            <button
              type="button"
              onClick={() => setFieldValue('classification', e?.label)}
              key={key}
              className={`${isSelected ? 'border-brand-blue bg-brand-blue/5' : 'border-layout-border'} cursor-pointer rounded-md border p-2`}
            >
              <div className="flex items-center gap-2">
                <img
                  className="h-[50px] w-[50px] rounded-md object-cover"
                  alt="bowel"
                  src={e?.image}
                />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-medium">{e?.label}</span>
                  <p className="text-text-secondary text-left text-xs">
                    {e?.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
