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
} from '@/utils';
import { useChartApi } from '@/apiHooks';

import EditNeurological from './EditNeurological';
import { OptionLabel } from './helpers';
import AuditModal from '@/contents/audit/AuditModal';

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

  const { getListHander, listState, list } = useChartApi();

  const data = list[Chart.NEUROLOGICAL] || [];

  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<NeurologicalChart>[]);
  }, [list]);

  useEffect(() => {
    getListHander(Chart.NEUROLOGICAL, query);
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
        return (
          <div>{OptionLabel?.eyeOpen[record?.data?.eye_opening] || 'N/A'}</div>
        );
      },
    },

    {
      title: 'Verbal Response',
      render: (value, record) => {
        return (
          <div>
            {OptionLabel?.verbalResponse[record?.data?.verbal_response] ||
              'N/A'}
          </div>
        );
      },
    },

    {
      title: 'Motor Response',
      render: (value, record) => {
        return (
          <div>
            {' '}
            {OptionLabel?.motorResponse[record?.data?.motor_response] || 'N/A'}
          </div>
        );
      },
    },
    {
      title: 'Right Eye Size',
      render: (value, record) => {
        return <div> {record?.data?.right_eye_size}mm</div>;
      },
    },
    {
      title: 'Left Eye Size',
      render: (value, record) => {
        return <div> {record?.data?.left_eye_size}mm</div>;
      },
    },

    {
      title: 'Right Eye',
      render: (value, record) => {
        return <div> {EyeReactionLabel[record?.data?.right_eye_reaction]}</div>;
      },
    },

    {
      title: 'Left Eye',
      render: (value, record) => {
        return <div> {EyeReactionLabel[record?.data?.left_eye_reaction]}</div>;
      },
    },

    {
      title: 'Right Arm',
      render: (value, record) => {
        return <div> {StrengthLabel[record?.data?.right_arm]}</div>;
      },
    },

    {
      title: 'Left Arm',
      render: (value, record) => {
        return <div>{StrengthLabel[record?.data?.left_arm]}</div>;
      },
    },

    {
      title: 'Right Leg',
      render: (value, record) => {
        return <div>{StrengthLabel[record?.data?.right_leg]}</div>;
      },
    },

    {
      title: 'Left Leg',
      render: (value, record) => {
        return <div>{StrengthLabel[record?.data?.left_leg]}</div>;
      },
    },

    {
      title: 'Speech',
      render: (value, record) => {
        return <div>{SpeechLabels[record?.data?.speech]}</div>;
      },
    },

    {
      title: 'Behavior',
      render: (value, record) => {
        return <div>{BehaviorLabels[record?.data?.behavior]}</div>;
      },
    },

    {
      title: 'Delirium Indicators',
      render: (value, record) => {
        return (
          <div>
            {DeliriumIndicatorsLabels[record?.data?.delirium_indicators]}
          </div>
        );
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
            description={record?.data?.user?.designation}
            fullName={record?.data?.user?.full_name}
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
          <EditNeurological query={query} />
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
