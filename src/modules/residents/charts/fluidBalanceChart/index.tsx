import { DateFormatter, MoreOptionMenu, MyButton, MyTable } from '@/components';
import {
  AppIcon,
  type IFluidBalanceList,
  type ITableColumns,
} from '@/interfaces';
import { fluidBalanceList } from '@/utils/mock/fluidBalanceData';
import EditFluidBalance from './EditFluidBalance';

export default function FluidBalanceChart() {
  const TableColum: ITableColumns<IFluidBalanceList>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },
    {
      title: 'Day',
      render: (value, record) => {
        return (
          <div className="flex flex-col text-xs">
            <span className="text-text-secondary">
              Total Intake: {record?.day?.total_intake} ml
            </span>
            <span className="text-text-secondary">
              Total Output: {record?.day?.total_output} ml
            </span>
            <span className="font-medium">
              Balance: {record?.day?.balance} ml
            </span>
          </div>
        );
      },
    },
    {
      title: 'Night',
      render: (value, record) => {
        return (
          <div className="flex flex-col text-xs">
            <span className="text-text-secondary">
              Total Intake: {record?.night?.total_intake} ml
            </span>
            <span className="text-text-secondary">
              Total Output: {record?.night?.total_output} ml
            </span>
            <span className="font-medium">
              Balance: {record?.night?.balance} ml
            </span>
          </div>
        );
      },
    },

    {
      title: 'Actions',
      render: () => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
              variant="outlined"
              size="middle"
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {},
                },
                {
                  label: 'Archive',
                  onClick: () => {},
                },
              ]}
            />
          </div>
        );
      },
    },
  ];

  return (
    <div className="h-full rounded-md bg-white p-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-end">
          {/* <span className="text-base font-medium">Records</span>  */}
          <EditFluidBalance />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={fluidBalanceList} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
