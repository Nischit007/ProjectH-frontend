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
  type ListQuery,
  type NeurologicalChart,
} from '@/interfaces';
import {
  BehaviorLabels,
  DeliriumIndicatorsLabels,
  EyeReactionLabel,
  StrengthLabel,
  SpeechLabels,
  groupDataByResident,
  getNextStepIndex,
  UserDesignationLabels,
} from '@/utils';
import { useChartApi } from '@/apiHooks';

import EditNeurological from './EditNeurological';
import { OptionLabel } from './helpers';
import AuditModal from '@/contents/audit/AuditModal';
import { exportNeurologicalChartToExcel } from '@/utils/excel/chart';

export default function Neurological({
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
    getListHander(Chart.NEUROLOGICAL, query);
  };

  const onEditField = async (payload: any) => {
    await editHandler(Chart.NEUROLOGICAL, payload, {
      onSuccess: async () => {
        fetchHandler();
      },
    });
  };
  const data = list[Chart.NEUROLOGICAL] || [];

  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<NeurologicalChart>[]);
  }, [list]);

  useEffect(() => {
    fetchHandler();
  }, [query]);

  const TableColum: ITableColumns<ChartGeneric<NeurologicalChart>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Eye Opening',
      render: (value, record) => {
        return OptionLabel?.eyeOpen[record?.data?.eye_opening] || 'N/A';
      },
    },

    {
      title: 'Verbal Response',
      render: (value, record) => {
        return (
          OptionLabel?.verbalResponse[record?.data?.verbal_response] || 'N/A'
        );
      },
    },

    {
      title: 'Motor Response',
      render: (value, record) => {
        return (
          OptionLabel?.motorResponse[record?.data?.motor_response] || 'N/A'
        );
      },
    },
    {
      title: 'Right Eye Size',
      render: (value, record) => {
        return record?.data?.right_eye_size
          ? `${record?.data?.right_eye_size}mm`
          : 'N/A';
      },
    },
    {
      title: 'Left Eye Size',
      render: (value, record) => {
        return record?.data?.left_eye_size
          ? `${record?.data?.left_eye_size}mm`
          : 'N/A';
      },
    },

    {
      title: 'Right Eye',
      render: (value, record) => {
        return EyeReactionLabel[record?.data?.right_eye_reaction] || 'N/A';
      },
    },

    {
      title: 'Left Eye',
      render: (value, record) => {
        return EyeReactionLabel[record?.data?.left_eye_reaction] || 'N/A';
      },
    },

    {
      title: 'Right Arm',
      render: (value, record) => {
        return StrengthLabel[record?.data?.right_arm] || 'N/A';
      },
    },

    {
      title: 'Left Arm',
      render: (value, record) => {
        return StrengthLabel[record?.data?.left_arm] || 'N/A';
      },
    },

    {
      title: 'Right Leg',
      render: (value, record) => {
        return StrengthLabel[record?.data?.right_leg] || 'N/A';
      },
    },

    {
      title: 'Left Leg',
      render: (value, record) => {
        return StrengthLabel[record?.data?.left_leg] || 'N/A';
      },
    },

    {
      title: 'Speech',
      render: (value, record) => {
        return SpeechLabels[record?.data?.speech] || 'N/A';
      },
    },

    {
      title: 'Behavior',
      render: (value, record) => {
        return BehaviorLabels[record?.data?.behavior] || 'N/A';
      },
    },

    {
      title: 'Delirium Indicators',
      render: (value, record) => {
        return (
          DeliriumIndicatorsLabels[record?.data?.delirium_indicators] || 'N/A'
        );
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
              onClick={() => exportNeurologicalChartToExcel(data)}
              name="Export to XLSX"
              color="primary"
              iconType={AppIcon.EXCEL}
              variant="outlined"
              size="middle"
            />
          )}
          <EditNeurological query={query} />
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
                      onClick={() => exportNeurologicalChartToExcel(e?.data)}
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
            pagination={{
              pageSize: 10,
            }}
            columns={TableColum}
          />
        </div>
      )}

      {selectedKey?.length == 1 && mode == 'edit' && (
        <EditNeurological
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
