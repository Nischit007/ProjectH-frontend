import { Form, Formik, useFormikContext } from 'formik';
import { useEffect, useMemo, useState } from 'react';
import { Timeline } from 'antd';
import * as yup from 'yup';

import {
  MyButton,
  MyInput,
  MyModal,
  RenderHTMLText,
  ReportLoader,
} from '@/components';
import { useResidentHandoverApi } from '@/apiHooks';
import { AppIcon, AsyncState } from '@/interfaces';
import { dateFormatter, getUserWithDesignation } from '@/utils';

export default function HandoverSection({
  resident_id,
}: {
  resident_id: string;
}) {
  const { current, currentState } = useResidentHandoverApi();
  const [editHandover, setEditHandover] = useState(false);
  return (
    <div className="overflow-hidden rounded-md bg-white">
      <div className="border-layout-border flex h-[50px] items-center justify-between border-b p-3">
        <span className="text-sm font-medium">Hand Over Notes</span>
        <div className="flex items-center gap-2">
          <TimelineComponent resident_id={resident_id} />
          <MyButton
            name={editHandover ? 'Save' : 'Edit'}
            variant={editHandover ? 'solid' : 'filled'}
            color={editHandover ? 'primary' : 'default'}
            onClick={() => setEditHandover((e) => !e)}
            iconType={AppIcon.EDIT}
            size="middle"
            htmlType="button"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 p-3">
        {currentState === AsyncState.LOADING ? (
          <div className="text-text-secondary text-center text-sm">
            Loading...
          </div>
        ) : editHandover ? (
          <>
            <CreateHandeOverNotes
              preValue={current?.notes || ''}
              onClose={() => setEditHandover(false)}
              resident_id={resident_id}
            />
          </>
        ) : !current ? (
          <div className="text-text-secondary text-center text-sm">
            No record yet.
          </div>
        ) : (
          <>
            <div className="rounded-md bg-gray-100 p-3 text-sm">
              <RenderHTMLText text={current?.notes || ''} />
            </div>

            <div className="text-text-secondary text-right text-xs">
              last update on{' '}
              {dateFormatter(current?.created_at, { showTime: true })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const CreateHandeOverNotes = ({
  resident_id,
  preValue,
  onClose,
}: {
  resident_id: string;
  preValue: string;
  onClose: () => void;
}) => {
  const { createHandler, getCurrentHandoverHander } = useResidentHandoverApi();
  const onSubmit = async (values: any) => {
    await createHandler(
      {
        resident_id,
        notes: values?.notes,
      },
      {
        onSuccess: async () => {
          typeof onClose == 'function' && onClose();
          getCurrentHandoverHander(resident_id);
        },
      }
    );
  };
  return (
    <Formik
      validationSchema={yup.object().shape({
        notes: yup.string().required(' '),
      })}
      initialValues={{ notes: preValue }}
      onSubmit={onSubmit}
    >
      <Form className="flex flex-col gap-2">
        <MyInput name="notes" inputType="text-editor" />
        <HandoverNoteState />
      </Form>
    </Formik>
  );
};

function HandoverNoteState() {
  const { submitForm } = useFormikContext();

  useEffect(() => {
    return () => {
      submitForm();
    };
  }, []);
  return <></>;
}

function TimelineComponent({ resident_id }: { resident_id: string }) {
  const [isOpen, setOpen] = useState(false);
  const {
    list,
    listState,
    getListHander,
    createHandler,
    getCurrentHandoverHander,
  } = useResidentHandoverApi();

  const onSubmit = async (values: any) => {
    await createHandler(
      {
        resident_id,
        notes: values?.notes,
      },
      {
        onSuccess: async () => {
          getCurrentHandoverHander(resident_id);
          getListHander({
            resident_id,
          });
        },
      }
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    getListHander({
      resident_id,
    });
  }, [resident_id, isOpen]);
  const reverseList = useMemo(() => {
    const tempData = [...(list || [])];
    return tempData?.reverse();
  }, [list]);

  return (
    <>
      <MyButton
        name="Timeline"
        variant="filled"
        size="middle"
        onClick={() => setOpen(true)}
        iconType={AppIcon.TIMELINE}
      />
      {isOpen && (
        <MyModal title={`Timeline`} onCancel={() => setOpen(false)}>
          <div className="flex flex-col gap-2">
            <ReportLoader list={list} loadingState={listState} />
            <Timeline
              mode="left"
              items={reverseList?.map((e, index) => {
                const currentVersion = index == 0;
                return {
                  color: currentVersion ? 'blue' : 'gray',
                  children: (
                    <div className="flex flex-col gap-2">
                      {currentVersion ? (
                        <span className="text-brand-blue font-medium">
                          Current
                        </span>
                      ) : (
                        <div>
                          <MyButton
                            onClick={() => {
                              onSubmit({
                                notes: e?.notes,
                              });
                            }}
                            size="small"
                            variant="outlined"
                            name="Restore this version"
                          />
                        </div>
                      )}
                      <div className="flex flex-col gap-2">
                        <span className="text-sm font-medium">
                          Edited handover note by{' '}
                          {getUserWithDesignation(e?.user)} at{' '}
                          {dateFormatter(e?.created_at, { showTime: true })}
                        </span>
                        <div className="rounded-md bg-gray-100 p-3 text-sm">
                          <RenderHTMLText text={e?.notes || ''} />
                        </div>
                      </div>
                    </div>
                  ),
                };
              })}
            />
          </div>
        </MyModal>
      )}
    </>
  );
}
