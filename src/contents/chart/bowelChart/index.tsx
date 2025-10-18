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
  type IBowel,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';
import {
  BowelColorLabels,
  BowelContinenceStatusLabels,
  BowelOdourLabels,
  BowelQuantityLabels,
  BowelTypeLabels,
  BowelUrgencyLabels,
  getNextStepIndex,
  groupDataByResident,
} from '@/utils';
import { useChartApi } from '@/apiHooks';

import EditBowelRecord from './EditBowelRecord';
import AuditModal from '@/contents/audit/AuditModal';

export default function BowelChart({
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
  const data = list[Chart.BOWEL] || [];
  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<IBowel>[]);
  }, [list]);
  useEffect(() => {
    getListHander(Chart.BOWEL, query);
  }, [query]);
  const TableColum: ITableColumns<ChartGeneric<IBowel>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Continence Status',
      render: (value, record) => {
        return (
          <div>
            {BowelContinenceStatusLabels[record?.data?.continence_status]}
          </div>
        );
      },
    },

    {
      title: 'Type of Bowel Movement',
      render: (value, record) => {
        return (
          <div>
            {BowelTypeLabels[record?.data?.type]}-{''}{' '}
            {record?.data?.classification}
          </div>
        );
      },
    },

    {
      title: 'Quantity',
      render: (value, record) => {
        return <div> {BowelQuantityLabels[record?.data?.quantity]}</div>;
      },
    },

    {
      title: 'Colour',
      render: (value, record) => {
        return <div> {BowelColorLabels[record?.data?.color]}</div>;
      },
    },

    {
      title: 'Odour',
      render: (value, record) => {
        return <div> {BowelOdourLabels[record?.data?.odour]}</div>;
      },
    },

    {
      title: 'Urgency',
      render: (value, record) => {
        return <div> {BowelUrgencyLabels[record?.data?.urgency]}</div>;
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
          <EditBowelRecord query={query} />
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
            data={data}
            isLoading={listState == AsyncState.LOADING}
            columns={TableColum}
          />
        </div>
      )}

      {selectedKey?.length == 1 && mode == 'edit' && (
        <EditBowelRecord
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
