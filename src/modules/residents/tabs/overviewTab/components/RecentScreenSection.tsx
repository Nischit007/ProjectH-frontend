import { MyButton, MyTable, MyTag } from '@/components';
import { Forms } from '@/constants';
import {
  AppIcon,
  Colors,
  type FormType,
  type ITableColumns,
  type IUser,
} from '@/interfaces';
import { dateFormatter, FormTypeLabel } from '@/utils';
import { users } from '@/utils/mock/userData';

enum FormStatus {
  COMPLETED = 'completed',
  INPROGRESS = 'inprogress',
  UNTOUCHED = 'untouched',
}
interface RecentScreen {
  type: FormType;
  status: FormStatus;
  date: Date;
  user: Partial<IUser>;
}

export default function RecentScreenSection() {
  const recentScreens: RecentScreen[] = Forms.map((e) => {
    return {
      date: new Date(),
      user: users[0],
      type: e?.key,
      status: [
        FormStatus.COMPLETED,
        FormStatus.INPROGRESS,
        FormStatus.UNTOUCHED,
      ][Math.floor(Math.random() * 3)],
    };
  });
  const StatusColor: Record<FormStatus, Colors> = {
    [FormStatus.COMPLETED]: Colors.GREEN,
    [FormStatus.INPROGRESS]: Colors.ORANGE,
    [FormStatus.UNTOUCHED]: Colors.GRAY,
  };

  const Columns: ITableColumns<RecentScreen>[] = [
    {
      render: (val, record) => {
        return (
          <div
            style={{
              borderColor: StatusColor[record?.status],
            }}
            className="border-l-2 pl-2 text-xs"
          >
            {FormTypeLabel[record?.type]}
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
              {dateFormatter(record?.date, { showTime: true })}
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
        />
      </div>
    </div>
  );
}
