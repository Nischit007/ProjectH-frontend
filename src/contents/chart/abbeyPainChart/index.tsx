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
  type IAbbey,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';
import {
  AbbeyTypeLabels,
  getNextStepIndex,
  groupDataByResident,
} from '@/utils';
import { useChartApi } from '@/apiHooks';
import AuditModal from '@/contents/audit/AuditModal';

import { OptionLabels } from './helpers';
import EditAbbeyPain from './EditAbbeyPain';

export default function AbbeyPainChart({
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
    getListHander(Chart.ABBEY, query);
  }, [query]);

  const data = list[Chart.ABBEY] || [];

  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<IAbbey>[]);
  }, [list]);

  const TableColum: ITableColumns<ChartGeneric<IAbbey>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Vocalisation',
      render: (value, record) => {
        return <div>{OptionLabels[record?.data?.vocalisation]}</div>;
      },
    },

    {
      title: 'Facial Expression',
      render: (value, record) => {
        return <div>{OptionLabels[record?.data?.facial_expression]}</div>;
      },
    },

    {
      title: 'Body Language Change',
      render: (value, record) => {
        return <div> {OptionLabels[record?.data?.body_language_change]}</div>;
      },
    },

    {
      title: 'Behavioural Change',
      render: (value, record) => {
        return <div> {OptionLabels[record?.data?.behavioural_change]}</div>;
      },
    },

    {
      title: 'Physiological Change',
      render: (value, record) => {
        return <div> {OptionLabels[record?.data?.physiological_change]}</div>;
      },
    },

    {
      title: 'Physical Change',
      render: (value, record) => {
        return <div> {OptionLabels[record?.data?.physical_change]}</div>;
      },
    },

    {
      title: 'Type of pain',
      render: (value, record) => {
        return <div> {AbbeyTypeLabels[record?.data?.type_of_pain]}</div>;
      },
    },

    {
      title: 'Action Taken',
      render: (value, record) => {
        return (
          <div className="flex flex-wrap gap-1">
            {record?.data?.action_taken?.map((e, key) => {
              return (
                <span className="bg-gray-200 px-2 whitespace-nowrap" key={key}>
                  {e}
                </span>
              );
            })}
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
            description={record?.user?.designation}
            fullName={record?.user?.full_name}
          />
        );
      },
    },

    {
      title: 'Actions',
      render: (values, record, index) => {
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
          <EditAbbeyPain query={query} />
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
        <EditAbbeyPain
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
