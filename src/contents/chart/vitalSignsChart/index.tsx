import { useEffect, useMemo, useState } from 'react';

import {
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyTable,
  ReportLoader,
  ReportResidentDetails,
} from '@/components';
import {
  AsyncState,
  Chart,
  SystemModule,
  type ChartGeneric,
  type ITableColumns,
  type IVitalSign,
  type ListQuery,
} from '@/interfaces';
import { useChartApi } from '@/apiHooks';
import {
  ConsciousStateLabel,
  getNextStepIndex,
  groupDataByResident,
  OxygenTherapyLabels,
} from '@/utils';

import EditVitalSigns from './EditVitalSigns';
import AuditModal from '@/contents/audit/AuditModal';

export default function VitalSign({
  query,
  groupByResident,
  hideCreateOption,
}: {
  query: ListQuery;
  groupByResident?: boolean;
  hideCreateOption?: boolean;
}) {
  const [selectedKey, setSelectedKey] = useState<number[]>([]);
  const [mode, setMode] = useState<'version_history' | 'edit' | 'none'>();

  const { getListHander, listState, list } = useChartApi();

  useEffect(() => {
    getListHander(Chart.VITAL_SIGN, query);
  }, [query]);
  const data = list[Chart.VITAL_SIGN] || [];

  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<IVitalSign>[]);
  }, [list]);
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
      render: (value, record, index) => {
        return (
          <div className="flex items-center gap-2">
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    setSelectedKey([index]);
                    setMode('edit');
                  },
                },
                {
                  label: 'Version History',
                  onClick: () => {
                    setSelectedKey([index]);
                    setMode('version_history');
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
    <div
      className={`${groupByResident ? '' : 'rounded-md bg-white p-4'} flex flex-col gap-2`}
    >
      {!hideCreateOption && (
        <div className="flex items-center justify-end">
          <EditVitalSigns query={query} />
        </div>
      )}

      {groupByResident ? (
        <>
          <ReportLoader list={data} loadingState={listState} />
          <div className="flex flex-col gap-4">
            {groupedData?.map((e, key) => {
              return (
                <div
                  className="flex flex-col gap-2 rounded-md bg-white p-4"
                  key={key}
                >
                  <ReportResidentDetails resident={e?.resident} />
                  <div className="w-full overflow-x-scroll">
                    <MyTable
                      isLoading={listState == AsyncState.LOADING}
                      data={e?.data || []}
                      columns={TableColum}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="overflow-x-scroll">
          <MyTable
            isLoading={listState == AsyncState.LOADING}
            data={data}
            columns={TableColum}
          />
        </div>
      )}

      {selectedKey?.length == 1 && mode == 'edit' && (
        <EditVitalSigns
          onClose={() => setMode('none')}
          edit_id={data[selectedKey?.[0] as number]?.id}
          query={query}
        />
      )}
      {selectedKey?.length == 1 && mode == 'version_history' && (
        <AuditModal
          type={SystemModule.CHART}
          id={data[selectedKey?.[0] as number]?.id}
          stepController={{
            total: data?.length,
            currentIndex: selectedKey?.[0],
            onChange: (delta) => {
              const nextIndex = getNextStepIndex(
                delta,
                data?.length,
                selectedKey?.[0] as number
              );
              setSelectedKey([nextIndex]);
            },
          }}
          onClose={() => setMode('none')}
        />
      )}
    </div>
  );
}
