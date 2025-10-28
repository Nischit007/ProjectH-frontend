import { useEffect, useMemo, useState } from 'react';
import { useChartApi } from '@/apiHooks';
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
  Colors,
  SystemModule,
  type ChartGeneric,
  type IFluidIntake,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';
import {
  getNextStepIndex,
  groupDataByResident,
  UserDesignationLabels,
} from '@/utils';

import EditFluidIntakeChart from './EditFluidIntakeChart';
import AuditModal from '@/contents/audit/AuditModal';
import { exportFluidIntakeToExcel } from '@/utils/excel/chart';

export default function FluidIntakeChart({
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
    getListHander(Chart.FLUID_INTAKE, query);
  };

  const onEditField = async (payload: any) => {
    await editHandler(Chart.FLUID_INTAKE, payload, {
      onSuccess: async () => {
        fetchHandler();
      },
    });
  };

  const data = list[Chart.FLUID_INTAKE] || [];

  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<IFluidIntake>[]);
  }, [list]);

  useEffect(() => {
    fetchHandler();
  }, [query]);

  const TableColum: ITableColumns<ChartGeneric<IFluidIntake>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },
    {
      title: 'Type',
      render: (value, record) => {
        return (
          <div>{record?.data?.type == 'target' ? 'Target' : 'Restriction'}</div>
        );
      },
    },
    {
      title: 'Amount',
      render: (value, record) => {
        return record?.data?.amount ? (
          <div>{record?.data?.amount}ml</div>
        ) : (
          'N/A'
        );
      },
    },
    {
      title: 'Status',
      render: (value, record) => {
        const targetAmount = record?.data?.amount;
        const totalIntake = (() => {
          return record?.data?.fluid_intake_record?.reduce((pre, curr) => {
            return pre + curr?.amount;
          }, 0);
        })();

        const status = (() => {
          const intakePercentage = (totalIntake / targetAmount) * 100;
          if (intakePercentage >= 110) {
            return {
              label: 'Overhydration',
              color: Colors.RED,
            };
          } else if (intakePercentage >= 90) {
            return {
              label: 'Normal',
              color: Colors.GREEN,
            };
          } else {
            return {
              label: 'Underhydration',
              color: Colors.BLUE,
            };
          }
        })();
        return (
          <div className="flex items-start">
            <div
              style={{
                backgroundColor: status?.color,
              }}
              className={`rounded-sm p-1 px-2 text-center text-xs font-medium whitespace-nowrap text-white capitalize`}
            >
              {status?.label || 'N/A'}
            </div>
          </div>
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
              onClick={() => exportFluidIntakeToExcel(data)}
              name="Export to XLSX"
              color="primary"
              iconType={AppIcon.EXCEL}
              variant="outlined"
              size="middle"
            />
          )}
          <EditFluidIntakeChart query={query} />
          {!groupByResident && <ArchiveComponent />}
        </div>
      )}

      {groupByResident ? (
        <div className="flex flex-col gap-4">
          {groupedData?.map((e, key) => {
            return (
              <>
                <ReportLoader list={data} loadingState={listState} />
                <div
                  className="flex flex-col gap-2 rounded-md bg-white p-4"
                  key={key}
                >
                  <ReportResidentDetails resident={e?.resident} />
                  <div className="flex justify-end">
                    <MyButton
                      onClick={() => exportFluidIntakeToExcel(e?.data)}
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
              </>
            );
          })}
        </div>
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
        <EditFluidIntakeChart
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
