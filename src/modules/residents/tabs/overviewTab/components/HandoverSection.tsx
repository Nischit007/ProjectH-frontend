import { Form, Formik } from 'formik';
import { useEffect, useMemo, useState } from 'react';
import { Timeline } from 'antd';
import * as yup from 'yup';

import { MyButton, MyInput, MyModal, ReportLoader } from '@/components';
import { useResidentHandoverApi } from '@/apiHooks';
import { AppIcon, AsyncState } from '@/interfaces';
import { dateFormatter } from '@/utils';

export default function HandoverSection({
  resident_id,
}: {
  resident_id: string;
}) {
  const { current, currentState } = useResidentHandoverApi();
  return (
    <div className="overflow-hidden rounded-md bg-white">
      <div className="border-layout-border flex h-[50px] items-center justify-between border-b p-3">
        <span className="text-sm font-medium">Hand Over Notes</span>
        <div className="flex items-center gap-2">
          <TimelineComponent resident_id={resident_id} />
          <CreateHandeOverNotes resident_id={resident_id} />
        </div>
      </div>
      <div className="flex flex-col gap-2 p-3">
        {currentState === AsyncState.LOADING ? (
          <div className="text-text-secondary text-center text-sm">
            Loading...
          </div>
        ) : !current ? (
          <div className="text-text-secondary text-center text-sm">
            No record yet.
          </div>
        ) : (
          <>
            <div className="rounded-md bg-gray-100 p-3 text-sm">
              {current?.notes}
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

const CreateHandeOverNotes = ({ resident_id }: { resident_id: string }) => {
  const [isOpen, setOpen] = useState(false);
  const { createHandler, getCurrentHandoverHander } = useResidentHandoverApi();
  const onSubmit = async (values: any) => {
    await createHandler(
      {
        resident_id,
        notes: values?.notes,
      },
      {
        onSuccess: async () => {
          getCurrentHandoverHander(resident_id);
          setOpen(false);
        },
      }
    );
  };
  return (
    <>
      <MyButton
        variant="filled"
        size="middle"
        onClick={() => setOpen(true)}
        iconType={AppIcon.EDIT}
      />
      {isOpen && (
        <MyModal
          centered
          mask
          onCancel={() => setOpen(false)}
          title="Handover Notes"
        >
          <Formik
            validationSchema={yup.object().shape({
              notes: yup.string().required(' '),
            })}
            initialValues={{ notes: '' }}
            onSubmit={onSubmit}
          >
            <Form className="flex flex-col gap-2">
              <MyInput name="notes" label="Notes" inputType="text-area" />
              <MyButton htmlType="submit" name="Submit" />
            </Form>
          </Formik>
        </MyModal>
      )}
    </>
  );
};

function TimelineComponent({ resident_id }: { resident_id: string }) {
  const [isOpen, setOpen] = useState(false);
  const { getListHander, list, listState } = useResidentHandoverApi();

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
                    <div className="flex flex-col">
                      {currentVersion && (
                        <span className="text-brand-blue font-medium">
                          Current
                        </span>
                      )}
                      <span className="text-base font-medium">{e?.notes}</span>
                      <span className="text-text-secondary text-sm">
                        {e?.user?.full_name} at{' '}
                        {dateFormatter(e?.created_at, { showTime: true })}
                      </span>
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
