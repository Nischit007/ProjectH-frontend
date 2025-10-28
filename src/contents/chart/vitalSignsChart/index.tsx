import { useEffect, useMemo, useState } from 'react';

import {
  ArchiveComponent,
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyButton,
  MyTable,
  ReportLoader,
  ReportResidentDetails,
} from '@/components';
import {
  AppIcon,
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
  UserDesignationLabels,
} from '@/utils';

import EditVitalSigns from './EditVitalSigns';
import AuditModal from '@/contents/audit/AuditModal';
import { exportVitalSignsToExcel } from '@/utils/excel/chart';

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

  const { getListHander, listState, list, editHandler } = useChartApi();

  const fetchHandler = () => {
    getListHander(Chart.VITAL_SIGN, query);
  };

  const onEditField = async (payload: any) => {
    await editHandler(Chart.VITAL_SIGN, payload, {
      onSuccess: async () => {
        fetchHandler();
      },
    });
  };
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
        return `${record?.data?.temperature ? `${record?.data?.temperature} °C ` : 'N/A'}`;
      },
    },

    {
      title: 'Heart Rate',
      render: (value, record) => {
        return `${record?.data?.heart_rate ? `${record?.data?.heart_rate} bpm ` : 'N/A'}`;
      },
    },

    {
      title: 'Respiratory Rate',
      render: (value, record) => {
        return `${record?.data?.respiratory_rate ? `${record?.data?.respiratory_rate} bpm ` : 'N/A'}`;
      },
    },

    {
      title: 'Blood Pressure (Systolic)',
      render: (value, record) => {
        return `${record?.data?.blood_pressure?.systolic ? `${record?.data?.blood_pressure?.systolic} mmHg ` : 'N/A'}`;
      },
    },

    {
      title: 'Blood Pressure (Diastolic)',
      render: (value, record) => {
        return `${record?.data?.blood_pressure?.diastolic ? `${record?.data?.blood_pressure?.diastolic} mmHg ` : 'N/A'}`;
      },
    },

    {
      title: 'O₂ Saturation',
      render: (value, record) => {
        return `${record?.data?.o2_saturation ? `${record?.data?.o2_saturation}% ` : 'N/A'}`;
      },
    },

    {
      title: 'Oxygen Therapy',
      render: (value, record) => {
        return OxygenTherapyLabels[record?.data?.oxygen_therapy] || 'N/A';
      },
    },

    {
      title: 'O₂ flow Rate',
      render: (value, record) => {
        return `${record?.data?.o2_flow_rate ? `${record?.data?.o2_flow_rate}L/min ` : 'N/A'}`;
      },
    },

    {
      title: 'Weight',
      render: (value, record) => {
        return `${record?.data?.weight ? `${record?.data?.weight}kg ` : 'N/A'}`;
      },
    },

    {
      title: 'BGL',
      render: (value, record) => {
        return `${record?.data?.bgl ? `${record?.data?.bgl}mmol/l ` : 'N/A'}`;
      },
    },

    {
      title: 'Conscious State',
      render: (value, record) => {
        return ConsciousStateLabel[record?.data?.conscious_state] || 'N/A';
      },
    },

    {
      title: 'Additional Comments',
      render: (value, record) => {
        return record?.data?.notes ? (
          <ExpandableText text={record?.data?.notes} />
        ) : (
          'N/A'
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
            description={UserDesignationLabels[record?.user?.designation]}
            fullName={record?.user?.full_name}
          />
        );
      },
    },
    {
      title: 'Actions',
      fixed: 'right',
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
                  label: record?.is_archive ? 'Unarchive' : 'Archive',
                  onClick: () => {
                    onEditField({
                      id: record?.id,
                      is_archive: !record?.is_archive,
                    });
                  },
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
        <div className="flex items-center justify-end gap-2">
          {data?.length > 0 && (
            <MyButton
              onClick={() => exportVitalSignsToExcel(data)}
              name="Export to XLSX"
              color="primary"
              iconType={AppIcon.EXCEL}
              variant="outlined"
              size="middle"
            />
          )}
          <EditVitalSigns query={query} />
          {!groupByResident && <ArchiveComponent />}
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
                  <div className="flex justify-end">
                    <MyButton
                      onClick={() => exportVitalSignsToExcel(data)}
                      name="Export to XLSX"
                      color="primary"
                      iconType={AppIcon.EXCEL}
                      variant="outlined"
                      size="middle"
                    />
                  </div>
                  <div className="w-full overflow-x-scroll">
                    <MyTable
                      isLoading={listState == AsyncState.LOADING}
                      data={e?.data || []}
                      columns={TableColum}
                      pagination={{
                        pageSize: 5,
                      }}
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
            pagination={{
              pageSize: 10,
            }}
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
