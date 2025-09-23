import { useEffect, useState } from 'react';

import {
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyTable,
} from '@/components';
import {
  AsyncState,
  Chart,
  type ChartGeneric,
  type IResident,
  type ITableColumns,
  type IVitalSign,
} from '@/interfaces';
import { useChartApi } from '@/apiHooks';
import { ConsciousStateLabel, OxygenTherapyLabels } from '@/utils';

import EditVitalSigns from './EditVitalSigns';

export default function VitalSign({ resident }: { resident: IResident }) {
  const [isEdit, setEdit] = useState('');

  const { getListHander, listState, list } = useChartApi();

  useEffect(() => {
    getListHander(Chart.VITAL_SIGN, resident?.id);
  }, []);
  const TableColum: ITableColumns<ChartGeneric<IVitalSign>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Temperature',
      render: (value, record) => {
        return <div>{record?.data?.temperature} °C</div>;
      },
    },

    {
      title: 'Heart Rate',
      render: (value, record) => {
        return <div> {record?.data?.heart_rate} bpm</div>;
      },
    },

    {
      title: 'Respiratory Rate',
      render: (value, record) => {
        return <div> {record?.data?.respiratory_rate} bpm</div>;
      },
    },

    {
      title: 'Blood Pressure (Systolic)',
      render: (value, record) => {
        return <div> {record?.data?.blood_pressure?.systolic} mmHg</div>;
      },
    },

    {
      title: 'Blood Pressure (Diastolic)',
      render: (value, record) => {
        return <div> {record?.data?.blood_pressure?.diastolic} mmHg</div>;
      },
    },

    {
      title: 'O₂ Saturation',
      render: (value, record) => {
        return <div> {record?.data?.o2_saturation}%</div>;
      },
    },

    {
      title: 'Oxygen Therapy',
      render: (value, record) => {
        return <div> {OxygenTherapyLabels[record?.data?.oxygen_therapy]}</div>;
      },
    },

    {
      title: 'O₂ flow Rate',
      render: (value, record) => {
        return <div> {record?.data?.o2_flow_rate}L/min</div>;
      },
    },

    {
      title: 'Weight',
      render: (value, record) => {
        return <div> {record?.data?.weight}kg</div>;
      },
    },

    {
      title: 'BGL',
      render: (value, record) => {
        return <div> {record?.data?.bgl}mmol/l</div>;
      },
    },

    {
      title: 'Conscious State',
      render: (value, record) => {
        return <div> {ConsciousStateLabel[record?.data?.conscious_state]}</div>;
      },
    },

    {
      title: 'Additional Comments',
      render: (value, record) => {
        return <ExpandableText text={record?.data?.notes} />;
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
        <EditVitalSigns resident={resident} />
      </div>
      <div className="overflow-x-scroll">
        <MyTable
          isLoading={listState == AsyncState.LOADING}
          data={list[Chart.VITAL_SIGN] || []}
          columns={TableColum}
        />
      </div>
      {isEdit && (
        <EditVitalSigns
          onClose={() => setEdit('')}
          edit_id={isEdit}
          resident={resident}
        />
      )}
    </div>
  );
}
