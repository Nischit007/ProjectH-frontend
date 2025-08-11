import { useState } from 'react';
import { Form, Formik, useFormikContext } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import { AppIcon, BodyDiagram, WoundType, type IWound } from '@/interfaces';

import { WoundClassification, WoundFormik } from '../helpers';
import { ImageMarker } from '../components';

export default function EditWoundChart() {
  const [open, setOpen] = useState(true);

  const BodyPart: Record<BodyDiagram, string> = {
    [BodyDiagram.FRONT]: '/images/body/front.svg',
    [BodyDiagram.BACK]: '/images/body/back.svg',
    [BodyDiagram.LEFT]: '/images/body/left.svg',
    [BodyDiagram?.RIGHT]: '/images/body/right.svg',
    [BodyDiagram.FINGER]: '/images/body/finger.svg',
    [BodyDiagram.ARM]: '/images/body/arm.svg',
    [BodyDiagram.TOE]: '/images/body/toe.svg',
  };
  const onSubmit = () => {};
  return (
    <>
      <MyButton
        iconType={AppIcon.ADD}
        size="middle"
        color="primary"
        onClick={() => setOpen(true)}
        name="New wound"
      />
      {open && (
        <MyModal onCancel={() => setOpen(false)} title="Add Wound">
          <Formik
            onSubmit={onSubmit}
            initialValues={WoundFormik.initialValues()}
            validationSchema={WoundFormik.validationSchema}
          >
            {({ values, setFieldValue }) => {
              return (
                <Form className="flex flex-col gap-4">
                  <MyInput
                    isRequired
                    name="date"
                    label="Date"
                    inputType="date"
                  />
                  <MyInput
                    isRequired
                    name="wound_type"
                    label="Classification"
                    inputType="select"
                    onChange={() => {
                      setFieldValue('wound_classification', '');
                    }}
                    options={[
                      {
                        label: 'Skin Tear',
                        value: WoundType.SKIN_TEAR,
                      },
                      {
                        label: 'Pressure Injury',
                        value: WoundType.PRESSURE_INJURY,
                      },
                      {
                        label: 'Incontinence Associated Dermatitis (IAD)',
                        value: WoundType.IAD,
                      },
                      {
                        label: 'Other',
                        value: WoundType.OTHER,
                      },
                    ]}
                  />
                  <WoundClassificationInput />
                  <MyInput
                    isRequired
                    name="location.diagram"
                    label="Wound Location"
                    inputType="select"
                    options={[
                      {
                        label: 'Front-body',
                        value: BodyDiagram.FRONT,
                      },
                      {
                        label: 'Back-body',
                        value: BodyDiagram.BACK,
                      },
                      {
                        label: 'Left-body',
                        value: BodyDiagram.LEFT,
                      },
                      {
                        label: 'Right-body',
                        value: BodyDiagram.RIGHT,
                      },
                      {
                        label: 'Arm',
                        value: BodyDiagram.ARM,
                      },
                      {
                        label: 'Fingers',
                        value: BodyDiagram.FINGER,
                      },
                      {
                        label: 'Toe',
                        value: BodyDiagram.TOE,
                      },
                    ]}
                  />
                  {values?.location?.diagram && (
                    <div className="flex flex-col items-center justify-center gap-2 rounded-md bg-gray-50 p-2">
                      <div className="text-text-secondary text-xs">
                        Tap the area on the body diagram where the wound is
                        located
                      </div>
                      <ImageMarker
                        onSelectPosition={(x, y) => {
                          setFieldValue('location.x', x);
                          setFieldValue('location.y', y);
                        }}
                        clearLocation={() => {
                          setFieldValue('location.x', undefined);
                          setFieldValue('location.y', undefined);
                        }}
                        selectedPosition={{
                          type: values?.location?.diagram,
                          x: values?.location?.x,
                          y: values?.location.y,
                        }}
                        type={values?.location?.diagram}
                        image={BodyPart[values?.location?.diagram]}
                      />
                      <MyInput
                        name="location.label"
                        isRequired
                        inputSize="middle"
                        placeholder="Enter the name of the selected body part"
                      />
                    </div>
                  )}
                  <MyInput
                    placeholder="Provide further information if needed…"
                    name="additional_information"
                    label="Additional Information"
                    inputType="text"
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

const WoundClassificationInput = () => {
  const { values, setFieldValue } = useFormikContext<IWound>();
  const woundClassifications = WoundClassification[values?.wound_type];
  if (!woundClassifications?.length) return <></>;
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm">
        Wound Classification <span className="text-red-500">*</span>
      </span>
      <div className="flex flex-col gap-2">
        {woundClassifications?.map((e, key) => {
          const isSelected = values?.wound_classification == e?.label;
          return (
            <button
              type="button"
              onClick={() => setFieldValue('wound_classification', e?.label)}
              key={key}
              className={`${isSelected ? 'border-brand-blue bg-brand-blue/5' : 'border-layout-border'} cursor-pointer rounded-md border p-2`}
            >
              <div className="flex items-center gap-2">
                <img
                  className="h-[50px] w-[50px] object-contain"
                  alt="wound"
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
