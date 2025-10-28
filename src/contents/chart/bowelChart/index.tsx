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
  UserDesignationLabels,
} from '@/utils';
import { useChartApi } from '@/apiHooks';

import EditBowelRecord from './EditBowelRecord';
import AuditModal from '@/contents/audit/AuditModal';
import { exportBowelChartToExcel } from '@/utils/excel/chart';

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

  const { getListHander, listState, list, editHandler } = useChartApi();

  const fetchHandler = () => {
    getListHander(Chart.BOWEL, query);
  };

  const onEditField = async (payload: any) => {
    await editHandler(Chart.BOWEL, payload, {
      onSuccess: async () => {
        fetchHandler();
      },
    });
  };

  const data = list[Chart.BOWEL] || [];
  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<IBowel>[]);
  }, [list]);
  useEffect(() => {
    fetchHandler();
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
          BowelContinenceStatusLabels[record?.data?.continence_status] || 'N/A'
        );
      },
    },

    {
      title: 'Type of Bowel Movement',
      render: (value, record) => {
        return (
          <div>
            {BowelTypeLabels[record?.data?.type] || 'N/A'}-{''}{' '}
            {record?.data?.classification || 'N/A'}
          </div>
        );
      },
    },

    {
      title: 'Quantity',
      render: (value, record) => {
        return BowelQuantityLabels[record?.data?.quantity] || 'N/A';
      },
    },

    {
      title: 'Colour',
      render: (value, record) => {
        return BowelColorLabels[record?.data?.color] || 'N/A';
      },
    },

    {
      title: 'Odour',
      render: (value, record) => {
        return BowelOdourLabels[record?.data?.odour] || 'N/A';
      },
    },

    {
      title: 'Urgency',
      render: (value, record) => {
        return BowelUrgencyLabels[record?.data?.urgency] || 'N/A';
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
              onClick={() => exportBowelChartToExcel(data)}
              name="Export to XLSX"
              color="primary"
              iconType={AppIcon.EXCEL}
              variant="outlined"
              size="middle"
            />
          )}
          <EditBowelRecord query={query} />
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
                      onClick={() => exportBowelChartToExcel(e?.data)}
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
            data={data}
            isLoading={listState == AsyncState.LOADING}
            columns={TableColum}
            pagination={{
              pageSize: 10,
            }}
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
