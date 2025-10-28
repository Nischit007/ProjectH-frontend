import { useEffect, useMemo, useState } from 'react';
import { Tooltip } from 'antd';

import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
  NameValueComponent,
  ReportResidentDetails,
} from '@/components';
import {
  BodyDiagramLabels,
  dateFormatter,
  getNextStepIndex,
  groupDataByResident,
  WoundRecordStatusLabels,
  WoundTypeLabels,
} from '@/utils';
import {
  AppIcon,
  AsyncState,
  Chart,
  SystemModule,
  type ITableColumns,
  type IWound,
  type IWoundRecord,
  type ListQuery,
} from '@/interfaces';
import { useChartApi } from '@/apiHooks';

import { EditWoundChart, EditWoundRecord } from './modals';
import { ImageMarker } from './components';
import { PainLevelDecorder } from './helpers';
import AuditModal from '@/contents/audit/AuditModal';
import { exportWoundRecordsToExcel } from '@/utils/excel/chart';

export default function WoundChart({
  query,
  groupByResident,
  hideCreateOption,
}: {
  query: ListQuery;

  groupByResident?: boolean;
  hideCreateOption?: boolean;
}) {
  const [selectedId, setSelectedId] = useState('');
  const [mode, setMode] = useState<'edit' | 'version_history' | 'none'>('none');
  const [selectedWound, setWound] = useState<string>('');
  const { getListHander, list } = useChartApi();

  const data = list?.[Chart.WOUND] || [];
  const selectedWoundDetails = useMemo(() => {
    return data?.find((e) => e?.id == selectedWound);
  }, [selectedWound, data, query]);

  const groupData = useMemo(() => {
    return groupDataByResident(data);
  }, [data, groupByResident]);

  useEffect(() => {
    if (data?.length > 0 && !groupByResident) {
      setWound(data?.[0]?.id);
    }
  }, [data, groupByResident]);

  useEffect(() => {
    getListHander(Chart.WOUND, query);
  }, [query]);

  return (
    <div
      className={`hide-scrollbar flex h-full flex-col gap-2 overflow-scroll ${groupByResident ? 'bg-transparent' : 'rounded-md bg-white p-4'} `}
    >
      {!hideCreateOption && (
        <div className="flex w-full items-end justify-end gap-2">
          <MyTag
            options={(list?.WOUND || [])?.map((e) => ({
              label: `${BodyDiagramLabels[e?.location?.diagram]} - ${e?.location?.label}`,
              value: e?.id,
            }))}
            styles={{
              minWidth: 250,
            }}
            placeholder="Select options"
            onChange={(value) => {
              setWound(value);
            }}
            value={selectedWoundDetails?.id}
          />
          <div>
            <EditWoundChart query={query} />
          </div>
        </div>
      )}
      {groupByResident ? (
        <div className="flex flex-col gap-4">
          {groupData?.map((e, key) => {
            return (
              <div
                className="flex flex-col gap-4 rounded-md bg-white p-4"
                key={key}
              >
                <ReportResidentDetails resident={e?.resident} />
                <div className="flex flex-col gap-2">
                  {e?.data?.map((wound, wKey) => {
                    return (
                      <div className="flex flex-col gap-2">
                        <span className="text-base font-medium">
                          Wound Details
                        </span>
                        <WoundDetails
                          hideCreateOption={hideCreateOption}
                          key={wKey}
                          onEditWound={(id) => {
                            setSelectedId(id);
                            setMode('edit');
                          }}
                          onVersionHistory={(id) => {
                            setSelectedId(id);
                            setMode('version_history');
                          }}
                          query={query}
                          details={wound}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        !!selectedWound &&
        selectedWoundDetails && (
          <WoundDetails
            onVersionHistory={(id) => {
              setSelectedId(id);
              setMode('version_history');
            }}
            onEditWound={(id) => {
              setSelectedId(id);
              setMode('edit');
            }}
            query={query}
            details={selectedWoundDetails}
          />
        )
      )}
      {selectedId && mode == 'edit' && (
        <EditWoundChart
          onClose={() => setMode('none')}
          edit_id={selectedId}
          query={query}
        />
      )}
      {selectedId && mode == 'version_history' && (
        <AuditModal
          onClose={() => setMode('none')}
          id={selectedId}
          type={SystemModule.WOUND}
        />
      )}
    </div>
  );
}

function WoundDetails({
  details,
  query,
  onEditWound,
  hideCreateOption,
  onVersionHistory,
}: {
  details: IWound;
  query: ListQuery;
  onEditWound: (id: string) => void;
  onVersionHistory: (id: string) => void;
  hideCreateOption?: boolean;
}) {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const [isEditWoundRecord, setEditWoundRecord] = useState('');
  const [openViewMode, setOpenViewMode] = useState(false);

  const { getListHander, list, listState } = useChartApi();

  const woundRecordLists = list?.WOUND_RECORD || [];

  useEffect(() => {
    // fetch wound records
    getListHander(Chart.WOUND_RECORD, query, details?.id);
  }, [query, details]);

  const TableColum: ITableColumns<IWoundRecord>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },
    {
      title: 'Size',
      render: (value, record) => {
        if (!record?.size) return 'N/A';
        return (
          <div className="flex items-center gap-2">
            <span className="whitespace-nowrap">
              <span className="text-text-secondary">length:</span>{' '}
              {record?.size?.length}mm
            </span>
            <span className="whitespace-nowrap">
              <span className="text-text-secondary">width:</span>{' '}
              {record?.size?.width}mm
            </span>
            <span className="whitespace-nowrap">
              <span className="text-text-secondary">depth:</span>{' '}
              {record?.size?.depth}mm
            </span>
          </div>
        );
      },
    },
    {
      title: 'Pain level',
      render: (value, record) => {
        return PainLevelDecorder(record?.pain_level) || 'N/A';
      },
    },
    {
      title: 'Status',
      render: (value, record) => {
        return WoundRecordStatusLabels[record?.status] || 'N/A';
      },
    },
    {
      title: 'Coducted by',
      render: (value, record) => {
        return (
          <EntityCard
            fullName={record?.user?.full_name}
            description={dateFormatter(record?.date)}
          />
        );
      },
    },
    {
      title: 'Next Review',
      render: (values, record) => {
        return record?.follow_up?.next_visit ? (
          <DateFormatter date={record?.follow_up?.next_visit} />
        ) : (
          'N/A'
        );
      },
    },
    {
      title: 'Actions',
      fixed: 'right',
      render: (value, record, index) => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
              onClick={() => {
                setOpenViewMode(true);
                setSelectedKey([index]);
              }}
              variant="outlined"
              size="middle"
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    setEditWoundRecord(record?.id);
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
    <div className="hide-scrollbar flex flex-col gap-5 overflow-scroll">
      <div className="flex flex-col gap-2">
        {/* MARK: Wound details */}
        <div className="border-layout-border grid grid-cols-3 gap-2 rounded-md bg-gray-50 p-4">
          <NameValueComponent
            label="Date"
            value={dateFormatter(details?.date)}
          />
          <NameValueComponent
            label="Classification"
            value={WoundTypeLabels[details?.wound_type]}
          />
          <div className="flex items-start justify-between">
            <NameValueComponent
              label="Wound Classification"
              value={details?.wound_classification || 'N/A'}
            />
            <MoreOptionMenu
              size="small"
              menu={[
                {
                  label: 'Edit',
                  onClick: () => {
                    onEditWound(details?.id);
                  },
                },
                {
                  label: 'Version History',
                  onClick: () => {
                    onVersionHistory(details?.id);
                  },
                },
                {
                  label: 'Archive',
                  onClick: () => {},
                },
              ]}
            />
          </div>
          <NameValueComponent
            label="Location"
            value={`${BodyDiagramLabels[details?.location?.diagram] || ''} - ${details?.location?.label}`}
          >
            <Tooltip
              color="white"
              title={
                <div>
                  <ImageMarker
                    disabled
                    type={details?.location?.diagram}
                    selectedPosition={{
                      type: details?.location?.diagram,
                      x: details?.location?.x,
                      y: details?.location?.y,
                    }}
                  />
                </div>
              }
            >
              <button className="text-brand-blue cursor-pointer text-xs">
                View diagram
              </button>
            </Tooltip>
          </NameValueComponent>
          <div className="col-span-2">
            <NameValueComponent
              label="Additional Information"
              value={details?.additional_information}
            />
          </div>
        </div>
      </div>

      {/* MARK:  wound record */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-base font-medium">Records</span>
          <div className="flex items-center gap-2">
            {woundRecordLists?.length > 0 && (
              <MyButton
                onClick={() => exportWoundRecordsToExcel(woundRecordLists)}
                name="Export to XLSX"
                color="primary"
                iconType={AppIcon.EXCEL}
                variant="outlined"
                size="middle"
              />
            )}
            {!hideCreateOption && (
              <EditWoundRecord query={query} wound={details} />
            )}
          </div>
        </div>
        <div className="overflow-x-scroll">
          <MyTable
            data={woundRecordLists}
            isLoading={listState === AsyncState.LOADING}
            columns={TableColum}
            rowSelection={{
              onChange: (keys) => setSelectedKey(keys),
              selectedRowKeys: selectedKeys,
            }}
          />
        </div>
      </div>
      {isEditWoundRecord && (
        <EditWoundRecord
          wound={details}
          onClose={() => setEditWoundRecord('')}
          edit_id={isEditWoundRecord}
          query={query}
        />
      )}
      {openViewMode && selectedKeys?.length == 1 && (
        <EditWoundRecord
          wound={details}
          onClose={() => {
            setEditWoundRecord('');
            setOpenViewMode(false);
          }}
          edit_id={woundRecordLists[selectedKeys[0] as number]?.id}
          isViewMode
          query={query}
          stepController={{
            total: woundRecordLists?.length,
            currentIndex: selectedKeys?.[0],
            onChange: (delta) => {
              const nextIndex = getNextStepIndex(
                delta,
                woundRecordLists?.length,
                selectedKeys?.[0] as number
              );
              setSelectedKey([nextIndex]);
            },
          }}
        />
      )}
    </div>
  );
}
