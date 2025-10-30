import { useState } from 'react';
import dayjs from 'dayjs';

import { MyButton, MyInput, MyModal, ReportLoader } from '@/components';
import { AppIcon, type Alert } from '@/interfaces';
import { dateFormatter, getIconsHandler } from '@/utils';
import { useAlertApi } from '@/apiHooks';
import { Form, Formik } from 'formik';
import * as yup from 'yup';
export default function AlertSection() {
  const { list, listState } = useAlertApi();
  return (
    <div className="overflow-scroll rounded-md bg-white">
      <div className="border-layout-border flex h-[50px] items-center gap-2 border-b p-3">
        <span className="text-sm font-medium">Alerts</span>
        {list?.length > 0 && (
          <div className="bg-brand-black flex h-6 w-6 items-center justify-center rounded-full text-sm text-white">
            {list?.length}
          </div>
        )}
      </div>
      <div className="h-[150px] overflow-y-scroll">
        <div className="flex flex-col gap-1 p-3">
          <ReportLoader list={list} loadingState={listState} />
          {list?.map((e, key) => {
            return <AlertCard index={key + 1} data={e} key={key} />;
          })}
        </div>
      </div>
    </div>
  );
}

const AlertCard = ({ data, index }: { data: Alert; index: number }) => {
  const [isOpen, setOpen] = useState(true);
  const DownIcon = getIconsHandler(AppIcon.DOWN);

  const isActive =
    !data?.is_resolved && dayjs(data?.end_date).isBefore(new Date());
  return (
    <div className="cursor-pointer overflow-hidden rounded-md">
      <div
        onClick={() => setOpen((e) => !e)}
        className={`flex items-center justify-between p-2 px-3 text-sm font-medium ${!isActive ? 'bg-red-100' : 'bg-yellow-100'}`}
      >
        <div className="flex items-center gap-2">
          {index}. <span>{data?.title}</span>
        </div>
        <div className="text-text-secondary text-xs">
          <DownIcon className={`${isOpen ? '' : '-rotate-90'} `} />
        </div>
      </div>
      {isOpen && (
        <div
          className={`flex flex-col gap-1 bg-red-50 p-2 text-sm ${!isActive ? 'bg-red-50' : 'bg-yellow-50'}`}
        >
          <p>{data?.description}</p>
          <div className="flex items-center justify-between">
            {!data?.is_resolved && <ResolveError alert={data} />}
            <span className="text-text-secondary text-left text-xs">
              {dateFormatter(data?.date, { showTime: true })}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

function ResolveError({ alert }: { alert: Alert }) {
  const [isOpen, setOpen] = useState(false);
  const { getListHandler, resolveAlertHandler } = useAlertApi();

  const handleResolve = async (value: any) => {
    resolveAlertHandler(
      {
        id: alert?.id,
        reason_for_resolve: value?.reason_for_resolve,
      },
      {
        onSuccess: async () => {
          await getListHandler(alert?.resident?.id as string);
        },
      }
    );
  };
  return (
    <>
      <MyButton
        name="Resolve"
        size="small"
        color="primary"
        variant="solid"
        onClick={() => setOpen(true)}
      />
      {isOpen && (
        <MyModal
          centered
          mask
          onCancel={() => setOpen(false)}
          title="Resolve Alert"
        >
          <Formik
            validationSchema={yup.object().shape({
              reason_for_resolve: yup.string().required(' '),
            })}
            initialValues={{ reason_for_resolve: '' }}
            onSubmit={handleResolve}
          >
            <Form className="flex flex-col gap-2">
              <MyInput name="reason_for_resolve" inputType="text-area" />
              <MyButton
                size="middle"
                color="primary"
                htmlType="submit"
                name="Submit"
              />
            </Form>
          </Formik>
        </MyModal>
      )}
    </>
  );
}
