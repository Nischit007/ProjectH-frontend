import { useState } from 'react';

import { useResidentPreferenceApi } from '@/apiHooks';
import { MyButton, MyTable, MyTag } from '@/components';
import { Forms } from '@/constants';
import {
  AppIcon,
  AsyncState,
  Colors,
  FormStatus,
  FormType,
  type IResident,
  type ITableColumns,
  type ResidentRecentScreen,
} from '@/interfaces';
import { dateFormatter, FormTypeLabel, getUserWithDesignation } from '@/utils';
import { EditForm } from '@/contents/form';

export default function RecentScreenSection({
  resident,
}: {
  resident: Partial<IResident>;
}) {
  const { recentScreen, recentScreenState, getRecentScreenHandler } =
    useResidentPreferenceApi();
  const [openForm, setForm] = useState<{
    formType: FormType | undefined;
    id?: string;
  }>({
    formType: undefined,
    id: undefined,
  });
  const recentScreens: Partial<ResidentRecentScreen>[] = (() => {
    return Forms?.map((e) => {
      const filledForm = recentScreen?.find((_e) => _e?.form_type == e?.key);
      if (filledForm) {
        return filledForm;
      }
      return {
        form_type: e?.key,
        status: FormStatus.UNTOUCHED,
      } as Partial<ResidentRecentScreen>;
    });
  })();

  const StatusColor: Record<FormStatus, Colors> = {
    [FormStatus.COMPLETED]: Colors.GREEN,
    [FormStatus.INPROGRESS]: Colors.ORANGE,
    [FormStatus.UNTOUCHED]: Colors.GRAY,
  };

  const Columns: ITableColumns<ResidentRecentScreen>[] = [
    {
      render: (val, record) => {
        return (
          <div
            style={{
              borderColor: StatusColor[record?.status],
            }}
            onClick={() => {
              setForm({
                formType: record?.form_type,
                id: record?.form_id,
              });
            }}
            className="hover:text-text-primary cursor-pointer border-l-2 pl-2 text-xs"
          >
            <div className="flex flex-col">
              <span className="text-sm hover:underline">
                {FormTypeLabel[record?.form_type]}
              </span>
              {(record?.status === FormStatus.COMPLETED ||
                record?.status === FormStatus.INPROGRESS) && (
                <span className="text-text-secondary text-xs">
                  {getUserWithDesignation(record?.user)} at{' '}
                  {dateFormatter(record?.reported_at)}
                </span>
              )}
            </div>
          </div>
        );
      },
    },
    {
      render: (val, record) => {
        if (
          record?.status == FormStatus?.COMPLETED ||
          record?.status == FormStatus?.INPROGRESS
        ) {
          return (
            <MyTag
              value={record?.status}
              viewMode
              size="small"
              options={[
                {
                  color: StatusColor[FormStatus?.COMPLETED],
                  label: 'Completed',
                  value: FormStatus.COMPLETED,
                },
                {
                  color: StatusColor[FormStatus?.INPROGRESS],
                  label: 'Inprogress',
                  value: FormStatus.INPROGRESS,
                },
              ]}
            />
          );
        }
        return <></>;
      },
    },
  ];
  return (
    <div className="overflow-hidden rounded-md bg-white">
      <div className="border-layout-border flex h-[50px] items-center justify-between border-b p-3">
        <span className="text-sm font-medium">Recent Screen</span>
      </div>
      <div className="border-layout-border m-3 max-h-[40vh] overflow-y-scroll">
        <MyTable
          size="small"
          hideHeader
          columns={Columns}
          data={recentScreens}
          isLoading={recentScreenState == AsyncState.LOADING}
        />
      </div>

      {openForm?.formType && (
        <EditForm
          defaultOpen
          form_id={openForm?.id}
          onEditSuccess={() => getRecentScreenHandler(resident?.id as string)}
          isViewMode={!!openForm?.id}
          onClose={() => {
            setForm({
              formType: undefined,
              id: undefined,
            });
          }}
          resident={resident}
          type={openForm?.formType}
        />
      )}
    </div>
  );
}
