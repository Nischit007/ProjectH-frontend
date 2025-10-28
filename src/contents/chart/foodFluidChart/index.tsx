import { useEffect, useMemo, useState } from 'react';

import { useChartApi } from '@/apiHooks';
import {
  FoodFluidAmountLabels,
  getNextStepIndex,
  groupDataByResident,
  UserDesignationLabels,
} from '@/utils';
import {
  ArchiveComponent,
  DateFormatter,
  EntityCard,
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
  type IFoodFluid,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';

import EditFoodFluid from './EditFoodFluid';
import AuditModal from '@/contents/audit/AuditModal';
import { exportFoodFluidToExcel } from '@/utils/excel/chart';

export default function FoodFluidChart({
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
    getListHander(Chart.FOOD_FLUIDS, query);
  };

  const onEditField = async (payload: any) => {
    await editHandler(Chart.FOOD_FLUIDS, payload, {
      onSuccess: async () => {
        fetchHandler();
      },
    });
  };
  const data = list[Chart.FOOD_FLUIDS] || [];

  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<IFoodFluid>[]);
  }, [list]);

  useEffect(() => {
    fetchHandler();
  }, [query]);

  const LabelFormatter = ({ items }: { items: IFoodFluid['breakfast'] }) => {
    if (!items?.length) {
      return 'N/A';
    }
    return (
      <div className="flex max-w-[250px] flex-wrap gap-1">
        {items?.map((e, key) => {
          return (
            <span
              className="text-text-secondary rounded-sm bg-gray-100 px-2 py-1 text-xs"
              key={key}
            >
              {e?.item} ({FoodFluidAmountLabels[e?.amount]})
            </span>
          );
        })}
      </div>
    );
  };
  const TableColum: ITableColumns<ChartGeneric<IFoodFluid>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },

    {
      title: 'Breakfast',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.breakfast} />;
      },
    },

    {
      title: 'Morning Tea',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.morning_tea} />;
      },
    },

    {
      title: 'Lunch',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.lunch} />;
      },
    },

    {
      title: 'Afternoon Tea',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.afternoon_tea} />;
      },
    },

    {
      title: 'Dinner',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.dinner} />;
      },
    },

    {
      title: 'Supper',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.supper} />;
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
              onClick={() => exportFoodFluidToExcel(data)}
              name="Export to XLSX"
              color="primary"
              iconType={AppIcon.EXCEL}
              variant="outlined"
              size="middle"
            />
          )}
          <EditFoodFluid query={query} />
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
                      onClick={() => exportFoodFluidToExcel(e?.data)}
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
                      pagination={{
                        pageSize: 5,
                      }}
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
            pagination={{
              pageSize: 10,
            }}
            columns={TableColum}
          />
        </div>
      )}

      {selectedKey?.length == 1 && mode == 'edit' && (
        <EditFoodFluid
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
