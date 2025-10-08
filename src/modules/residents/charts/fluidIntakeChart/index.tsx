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
  Colors,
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

  const TableColum: ITableColumns<ChartGeneric<IFluidIntake>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },
    {
      title: 'Type',
      render: (value, record) => {
        return (
          <div>{record?.data?.type == 'target' ? 'Target' : 'Restriction'}</div>
        );
      },
    },
    {
      title: 'Amount',
      render: (value, record) => {
        return <div>{record?.data?.amount}ml</div>;
      },
    },
    {
      title: 'Status',
      render: (value, record) => {
        const targetAmount = record?.data?.amount;
        const totalIntake = (() => {
          return record?.data?.fluid_intake_record?.reduce((pre, curr) => {
            return pre + curr?.amount;
          }, 0);
        })();

        const status = (() => {
          const intakePercentage = (totalIntake / targetAmount) * 100;
          if (intakePercentage >= 110) {
            return {
              label: 'Overhydration',
              color: Colors.RED,
            };
          } else if (intakePercentage >= 90) {
            return {
              label: 'Normal',
              color: Colors.GREEN,
            };
          } else {
            return {
              label: 'Underhydration',
              color: Colors.BLUE,
            };
          }
        })();
        return (
          <div className="flex items-start">
            <div
              style={{
                backgroundColor: status?.color,
              }}
              className={`rounded-sm p-1 px-2 text-center text-xs font-medium whitespace-nowrap text-white capitalize`}
            >
              {status?.label || 'N/A'}
            </div>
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
