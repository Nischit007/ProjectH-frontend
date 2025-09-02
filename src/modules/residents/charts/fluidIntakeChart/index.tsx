import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type IFluidIntake, type ITableColumns } from '@/interfaces';
import { fluidIntake } from '@/utils/mock/fluidIntakeData';
import EditFluidIntakeChart from './EditFluidIntakeChart';

export default function FluidIntakeChart() {
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'normal':
        return 'bg-green-400';
      case 'overhydration':
        return 'bg-red-500';
      case 'underhydration':
        return 'bg-blue-400';
      default:
        return 'bg-gray-100';
    }
  };

  const TableColum: ITableColumns<IFluidIntake>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },
    {
      title: 'Fluid Restriction',
      render: (value, record) => {
        return <div>{record?.fluid_restriction}</div>;
      },
    },
    {
      title: 'Target',
      render: (value, record) => {
        return <div>{record?.target}</div>;
      },
    },
    {
      title: 'Status',
      render: (value, record) => {
        return (
          <div
            className={`w-3/4 rounded-lg p-1 text-xs font-medium text-white ${getStatusClass(record.status)}`}
          >
            <div className="text-center">{record?.status}</div>
          </div>
        );
      },
    },

    {
      title: 'Staff Name',
      render: (value, record) => {
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={record?.user.designations?.join(', ')}
            fullName={record?.user.fullName}
          />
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
          <EditFluidIntakeChart />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={fluidIntake} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
