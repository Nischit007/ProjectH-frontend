import { useEffect, useState } from 'react';
import { Form, Formik, useFormikContext } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import {
  AppIcon,
  AsyncState,
  BodyDiagram,
  Chart,
  WoundType,
  type IWound,
  type ListQuery,
} from '@/interfaces';
import { useChartApi } from '@/apiHooks';

import { WoundClassification, WoundFormik } from '../helpers';
import { ImageMarker } from '../components';

export default function EditWoundChart({
  query,
  edit_id,
  onClose,
  skipListApi,
}: {
  query: ListQuery;
  edit_id?: string;
  skipListApi?: boolean;
  onClose?: () => void;
}) {
  const [open, setOpen] = useState(edit_id || skipListApi || false);

  const {
    details,
    detailsState,
    editHandler,
    getDetailsHander,
    getListHander,
  } = useChartApi();
  const onSubmit = async (values: any) => {
    await editHandler(
      Chart.WOUND,
      {
        resident_id: query?.resident_id,
        chart_type: Chart.WOUND,
        ...values,
      },
      {
        async onSuccess() {
          if (!skipListApi) {
            await getListHander(Chart.WOUND, query);
          }
          onCloseHandler();
        },
      }
    );
  };
  useEffect(() => {
    if (!edit_id) return;
    getDetailsHander(Chart.WOUND, edit_id);
  }, [edit_id]);

  const onCloseHandler = () => {
    setOpen(false);
    typeof onClose == 'function' && onClose();
  };
  return (
    <>
      {!(edit_id || skipListApi) && (
        <MyButton
          block
          iconType={AppIcon.ADD}
          size="middle"
          color="primary"
          onClick={() => setOpen(true)}
          name="New wound"
        />
      )}
      {open && (
        <MyModal
          onCancel={() => setOpen(false)}
          title={`${edit_id ? 'Edit' : 'Add'} Wound`}
        >
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={WoundFormik.initialValues(
              edit_id && details ? (details as IWound) : {}
            )}
            validationSchema={WoundFormik.validationSchema}
          >
            {({ values, setFieldValue }) => {
              if (edit_id && detailsState === AsyncState.LOADING) {
                return (
                  <span className="text-center text-sm text-gray-500">
                    Loading...
                  </span>
                );
              }
              return (
                <Form className="hide-scrollbar flex flex-col gap-4 overflow-scroll">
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

                  <div className="hide-scrollbar flex flex-col items-center justify-center gap-2 overflow-scroll rounded-md bg-gray-50 p-2">
                    <div className="text-text-secondary text-xs">
                      Tap the area on the body diagram where the wound is
                      located
                    </div>
                    <div className="flex w-full gap-5 overflow-x-scroll">
                      {[
                        BodyDiagram.FRONT,
                        BodyDiagram.BACK,
                        BodyDiagram.LEFT,
                        BodyDiagram.RIGHT,
                      ]?.map((e, key) => {
                        return (
                          <ImageMarker
                            key={key}
                            onSelectPosition={(x, y, type) => {
                              setFieldValue('location.x', x);
                              setFieldValue('location.y', y);
                              setFieldValue('location.diagram', type);
                            }}
                            clearLocation={() => {
                              setFieldValue('location.x', undefined);
                              setFieldValue('location.y', undefined);
                              setFieldValue('location.diagram', undefined);
                            }}
                            selectedPosition={{
                              type: values?.location?.diagram,
                              x: values?.location?.x,
                              y: values?.location.y,
                            }}
                            type={e}
                          />
                        );
                      })}
                    </div>
                    <MyInput
                      name="location.label"
                      isRequired
                      inputSize="middle"
                      placeholder="Enter the name of the selected body part"
                    />
                  </div>
                  <MyInput
                    placeholder="Provide further information if needed…"
                    name="additional_information"
                    label="Additional Information"
                    inputType="text"
                  />
                  <FormSubmitButton
                    discardButton={{
                      hide: true,
                    }}
                    submitButton={{
                      label: 'Submit',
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
                  className="h-[50px] w-[50px] rounded-md object-cover"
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
