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
import { FormTypeLabel } from '@/utils';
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
            className="border-l-2 pl-2 text-xs"
          >
            {FormTypeLabel[record?.form_type]}
          </div>
        );
      },
    },
    {
      render: (val, record) => {
        return (
          <div>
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
                {
                  color: StatusColor[FormStatus?.UNTOUCHED],
                  label: 'Untouched',
                  value: FormStatus.UNTOUCHED,
                },
              ]}
            />
          </div>
        );
      },
    },
    {
      render: (val, record) => {
        if (record?.status == FormStatus.UNTOUCHED && !record?.form_id) {
          return (
            <div>
              <MyButton
                size="small"
                variant="outlined"
                iconPosition="end"
                onClick={() => {
                  setForm({
                    formType: record?.form_type,
                  });
                }}
                iconType={AppIcon.RIGHT}
                color="primary"
                name="Fill now"
              />
            </div>
          );
        }
        return (
          <div className="flex items-center gap-2">
            {/* <EntityCard
              config={{
                hideProfile: true,
              }}
              description={dateFormatter(record?.reported_at, {
                showTime: true,
              })}
              fullName={record?.user?.full_name}
            /> */}
            <MyButton
              size="middle"
              onClick={() =>
                setForm({
                  formType: record?.form_type,
                  id: record?.form_id,
                })
              }
              isRounded
              variant="outlined"
              iconType={AppIcon.EYE}
            />
          </div>
        );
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
