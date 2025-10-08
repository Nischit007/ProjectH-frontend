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
} from '@/components';
import {
  BodyDiagramLabels,
  dateFormatter,
  getNextStepIndex,
  WoundRecordStatusLabels,
  WoundTypeLabels,
} from '@/utils';
import {
  AppIcon,
  AsyncState,
  Chart,
  type IResident,
  type ITableColumns,
  type IWound,
  type IWoundRecord,
} from '@/interfaces';
import { useChartApi } from '@/apiHooks';

import { EditWoundChart, EditWoundRecord } from './modals';
import { ImageMarker } from './components';
import { PainLevelDecorder } from './helpers';

export default function WoundChart({ resident }: { resident: IResident }) {
  const [isEdit, setEdit] = useState('');
  const [selectedWound, setWound] = useState<string>('');
  const { getListHander, list } = useChartApi();

  const selectedWoundDetails = useMemo(() => {
    return list?.WOUND?.find((e) => e?.id == selectedWound);
  }, [selectedWound, list, resident]);

  useEffect(() => {
    if (!resident) return;
    getListHander(Chart.WOUND, resident?.id);
  }, [resident]);

  return (
    <div className="hide-scrollbar flex h-full flex-col gap-2 overflow-scroll rounded-md bg-white p-4">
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
          <EditWoundChart resident={resident} />
        </div>
      </div>
      {!!selectedWound && selectedWoundDetails && (
        <WoundDetails
          onEditWound={(id) => {
            setEdit(id);
          }}
          resident={resident}
          details={selectedWoundDetails}
        />
      )}
      {isEdit && (
        <EditWoundChart
          onClose={() => setEdit('')}
          edit_id={isEdit}
          resident={resident}
        />
      )}
    </div>
  );
}

function WoundDetails({
  details,
  resident,
  onEditWound,
}: {
  details: IWound;
  resident: IResident;
  onEditWound: (id: string) => void;
}) {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const [isEditWoundRecord, setEditWoundRecord] = useState('');
  const [openViewMode, setOpenViewMode] = useState(false);

  const { getListHander, list, listState } = useChartApi();

  const woundRecordLists = list?.WOUND_RECORD || [];

  useEffect(() => {
    if (!resident) return;
    // fetch wound records
    getListHander(Chart.WOUND_RECORD, details?.id);
  }, [resident, details, resident]);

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
        return <div>{PainLevelDecorder(record?.pain_level)}</div>;
      },
    },
    {
      title: 'Status',
      render: (value, record) => {
        return <div>{WoundRecordStatusLabels[record?.status]}</div>;
      },
    },
    {
      title: 'Coducted by',
      render: () => {
        return (
          <EntityCard
            fullName={''} // TODO: udpate its value
            description={dateFormatter(new Date())}
          />
        );
      },
    },
    {
      title: 'Next Review',
      render: (values, record) => {
        return <DateFormatter date={record?.follow_up?.next_visit} />;
      },
    },
    {
      title: 'Actions',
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
          <EditWoundRecord resident={resident} wound={details} />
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
          resident={resident}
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
          resident={resident}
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
