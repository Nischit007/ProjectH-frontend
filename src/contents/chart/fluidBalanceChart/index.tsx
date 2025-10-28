import { useEffect, useMemo, useState } from 'react';
import {
  ArchiveComponent,
  DateFormatter,
  EntityCard,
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
  type IFluidBalance,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';
import { useChartApi } from '@/apiHooks';
import {
  getNextStepIndex,
  groupDataByResident,
  UserDesignationLabels,
} from '@/utils';

import EditFluidBalance from './EditFluidBalance';
import { getDayNightFluilds } from './helpers';
import AuditModal from '@/contents/audit/AuditModal';

export default function FluidBalanceChart({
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
    getListHander(Chart.FLUID_BALANCE, query);
  };

  const onEditField = async (payload: any) => {
    await editHandler(Chart.FLUID_BALANCE, payload, {
      onSuccess: async () => {
        fetchHandler();
      },
    });
  };

  const data = list[Chart.FLUID_BALANCE] || [];

  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<IFluidBalance>[]);
  }, [list]);

  useEffect(() => {
    fetchHandler();
  }, [query]);
  const TableColum: ITableColumns<ChartGeneric<IFluidBalance>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },
    {
      title: 'Day',
      render: (value, record) => {
        const { dayFluid: dayIntake } = getDayNightFluilds(
          record?.data?.fluid_intake
        );
        const { dayFluid: dayOutput } = getDayNightFluilds(
          record?.data?.fluid_output
        );

        return (
          <div className="flex flex-col text-xs">
            <span className="text-text-secondary">
              Total Intake: {dayIntake || 0} ml
            </span>
            <span className="text-text-secondary">
              Total Output: {dayOutput || 0} ml
            </span>
            <span className="font-medium">
              Balance: {dayIntake - dayOutput} ml
            </span>
          </div>
        );
      },
    },
    {
      title: 'Night',
      render: (value, record) => {
        const { nightFluid: nightIntake } = getDayNightFluilds(
          record?.data?.fluid_intake
        );
        const { nightFluid: nightOutput } = getDayNightFluilds(
          record?.data?.fluid_output
        );
        return (
          <div className="flex flex-col text-xs">
            <span className="text-text-secondary">
              Total Intake: {nightIntake} ml
            </span>
            <span className="text-text-secondary">
              Total Output: {nightOutput} ml
            </span>
            <span className="font-medium">
              Balance: {nightIntake - nightOutput} ml
            </span>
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
          <EditFluidBalance query={query} />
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
        <EditFluidBalance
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
