import { useNavigate } from 'react-router';

import { useResidentPreferenceApi } from '@/apiHooks';
import { MyButton, MyTable, MyTag } from '@/components';
import { Forms } from '@/constants';
import {
  AppIcon,
  AsyncState,
  Colors,
  FormStatus,
  SearchParams,
  type ITableColumns,
  type ResidentRecentScreen,
} from '@/interfaces';
import { dateFormatter, FormTypeLabel } from '@/utils';

export default function RecentScreenSection() {
  const { recentScreen, recentScreenState } = useResidentPreferenceApi();
  const navigate = useNavigate();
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
        if (record?.status == FormStatus.UNTOUCHED) {
          return (
            <div>
              <MyButton
                size="small"
                variant="outlined"
                iconPosition="end"
                onClick={() => {
                  navigate({
                    pathname: 'forms',
                    search: `?${SearchParams.ACTIVE_FORM}=${record?.form_type}`,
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
          <div className="flex flex-col text-xs">
            <span className="font-medium">{record?.user?.full_name}</span>
            <span className="text-text-secondary">
              {dateFormatter(record?.reported_at, { showTime: true })}
            </span>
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
    </div>
  );
}
