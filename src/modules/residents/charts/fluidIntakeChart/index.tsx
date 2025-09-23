import { useEffect, useState } from 'react';
import { useChartApi } from '@/apiHooks';
import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyTable,
} from '@/components';
import {
  AsyncState,
  Chart,
  type ChartGeneric,
  type IFluidIntake,
  type IResident,
  type ITableColumns,
} from '@/interfaces';
import EditFluidIntakeChart from './EditFluidIntakeChart';

export default function FluidIntakeChart({
  resident,
}: {
  resident: IResident;
}) {
  const [isEdit, setEdit] = useState('');

  const { getListHander, listState, list } = useChartApi();

  useEffect(() => {
    getListHander(Chart.FLUID_INTAKE, resident?.id);
  }, []);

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

  const TableColum: ITableColumns<ChartGeneric<IFluidIntake>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },
    {
      title: 'Fluid Restriction',
      render: (value, record) => {
        return <div>{record?.data?.fluid_restriction}ml</div>;
      },
    },
    {
      title: 'Target',
      render: (value, record) => {
        return <div>{record?.data?.target}ml</div>;
      },
    },
    {
      title: 'Status',
      render: (value, record) => {
        const status = ''; // TODO: Ref design to decode status
        return (
          <div
            className={`rounded-sm p-1 px-2 text-center text-xs font-medium whitespace-nowrap text-white capitalize ${getStatusClass(status)}`}
          >
            {record?.data?.status || 'N/A'}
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
            description={record?.user?.designation}
            fullName={record?.user?.full_name}
          />
        );
      },
    },
    {
      title: 'Actions',
      render: (value, record) => {
        return (
          <div className="flex items-center gap-2">
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    setEdit(record?.id);
                  },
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
    <div className="flex h-full flex-col gap-2 rounded-md bg-white p-4">
      <div className="flex items-center justify-end">
        <EditFluidIntakeChart resident={resident} />
      </div>
      <div className="overflow-x-scroll">
        <MyTable
          data={list[Chart.FLUID_INTAKE] || []}
          isLoading={listState == AsyncState.LOADING}
          columns={TableColum}
        />
      </div>
      {isEdit && (
        <EditFluidIntakeChart
          onClose={() => setEdit('')}
          edit_id={isEdit}
          resident={resident}
        />
      )}
    </div>
  );
}
