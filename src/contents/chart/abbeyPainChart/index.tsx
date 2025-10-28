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
  type IAbbey,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';
import {
  AbbeyTypeLabels,
  getNextStepIndex,
  groupDataByResident,
  UserDesignationLabels,
} from '@/utils';
import { useChartApi } from '@/apiHooks';
import AuditModal from '@/contents/audit/AuditModal';

import { OptionLabels } from './helpers';
import EditAbbeyPain from './EditAbbeyPain';
import { exportAbbeyPainScaleToExcel } from '@/utils/excel/chart';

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
  const { getListHander, listState, list, editHandler } = useChartApi();

  const fetchHandler = () => {
    getListHander(Chart.ABBEY, query);
  };

  const onEditField = async (payload: any) => {
    await editHandler(Chart.ABBEY, payload, {
      onSuccess: async () => {
        fetchHandler();
      },
    });
  };

  useEffect(() => {
    fetchHandler();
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
        return OptionLabels[record?.data?.vocalisation] || 'N/A';
      },
    },

    {
      title: 'Facial Expression',
      render: (value, record) => {
        return OptionLabels[record?.data?.facial_expression] || 'N/A';
      },
    },

    {
      title: 'Body Language Change',
      render: (value, record) => {
        return OptionLabels[record?.data?.body_language_change] || 'N/A';
      },
    },

    {
      title: 'Behavioural Change',
      render: (value, record) => {
        return OptionLabels[record?.data?.behavioural_change] || 'N/A';
      },
    },

    {
      title: 'Physiological Change',
      render: (value, record) => {
        return OptionLabels[record?.data?.physiological_change] || 'N/A';
      },
    },

    {
      title: 'Physical Change',
      render: (value, record) => {
        return OptionLabels[record?.data?.physical_change] || 'N/A';
      },
    },

    {
      title: 'Type of pain',
      render: (value, record) => {
        return record?.data?.type_of_pain ? (
          <div> {AbbeyTypeLabels[record?.data?.type_of_pain]}</div>
        ) : (
          'N/A'
        );
      },
    },

    {
      title: 'Action Taken',
      render: (value, record) => {
        return record?.data?.action_taken?.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {record?.data?.action_taken?.map((e, key) => {
              return (
                <span className="bg-gray-200 px-2 whitespace-nowrap" key={key}>
                  {e}
                </span>
              );
            })}
          </div>
        ) : (
          'N/A'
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
      <div className="flex items-center justify-end gap-2">
        {!groupByResident && (
          <MyButton
            onClick={() => exportAbbeyPainScaleToExcel(data)}
            name="Export to XLSX"
            color="primary"
            iconType={AppIcon.EXCEL}
            variant="outlined"
            size="middle"
          />
        )}

        {!hideCreateOption && <EditAbbeyPain query={query} />}
        {!groupByResident && <ArchiveComponent />}
      </div>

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
                      onClick={() => exportAbbeyPainScaleToExcel(e?.data)}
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
