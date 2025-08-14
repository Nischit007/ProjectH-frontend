import { memo, useState } from 'react';
import { Form, Formik } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import {
  AppIcon,
  BowelContinenceStatus,
  BowelOdour,
  BowelQuantity,
  BowelUrgency,
  Color,
  Type,
} from '@/interfaces';
import { BowelRecordFormik } from './helpers';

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
                  <Bowel
                    isBowelOpened={values?.bowel_opened?.bowel_opened_today}
                  />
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
        name="bowel_opened.bowel_opened_today"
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
            name="bowel_opened.continence_status"
          />

          <MyInput
            inputType="select"
            isRequired
            options={[
              {
                label: 'Type 1',
                value: Type.TYPE_1,
              },
              {
                label: 'Type 2',
                value: Type.TYPE_2,
              },
              {
                label: 'Type 3',
                value: Type.TYPE_3,
              },
              {
                label: 'Type 4',
                value: Type.TYPE_4,
              },
              {
                label: 'Type 5',
                value: Type.TYPE_5,
              },
              {
                label: 'Type 6',
                value: Type.TYPE_6,
              },
              {
                label: 'Type 7',
                value: Type.TYPE_7,
              },
            ]}
            placeholder="Select Type Of Bowel Movement"
            label="Type Of Bowel Movement"
            name="bowel_opened.type"
          />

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
            name="bowel_opened.quantity"
          />

          <MyInput
            inputType="select"
            isRequired
            options={[
              {
                label: 'Brown',
                value: Color.BROWN,
              },
              {
                label: 'Black',
                value: Color.BLACK,
              },
              {
                label: 'Green',
                value: Color.GREEN,
              },
              {
                label: 'Red',
                value: Color.RED,
              },
              {
                label: 'Pale',
                value: Color.PALE,
              },
            ]}
            placeholder="Select Color"
            label="Color"
            name="bowel_opened.color"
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
            name="bowel_opened.odour"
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
            name="bowel_opened.urgency"
          />
        </>
      )}
    </div>
  );
});
