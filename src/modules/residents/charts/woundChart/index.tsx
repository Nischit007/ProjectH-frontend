import { useState } from 'react';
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
  WoundRecordStatusLabels,
  WoundTypeLabels,
} from '@/utils';
import {
  AppIcon,
  Colors,
  WoundStatus,
  type ITableColumns,
  type IWoundRecord,
} from '@/interfaces';
import { woundRecords, wounds } from '@/utils/mock/woundData';

import { EditWoundChart, EditWoundRecord } from './modals';
import { ImageMarker } from './components';
import { PainLevelDecorder } from './helpers';

export default function WoundChart() {
  const [selectedWound, setWound] = useState<string>('');
  return (
    <div className="hide-scrollbar g grid h-full grid-cols-[300px_1fr] overflow-scroll rounded-md bg-white">
      <WoundList selectedWound={selectedWound} setWound={setWound} />
      {selectedWound && <WoundDetails />}
    </div>
  );
}

function WoundList({
  selectedWound,
  setWound,
}: {
  selectedWound: string;
  setWound: (id: string) => void;
}) {
  return (
    <div className="border-layout-border flex h-full flex-col gap-2 overflow-y-scroll border-r p-2">
      <div>
        <EditWoundChart />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Wounds</span>
        <MyTag
          value={'all'}
          options={[
            {
              label: 'All',
              value: 'all',
            },
            {
              label: 'Active',
              value: 'active',
            },
            {
              label: 'Completed',
              value: 'completed',
            },
          ]}
        />
      </div>
      <div className="flex h-full flex-col gap-1 overflow-y-scroll">
        {wounds.map((wound, key) => {
          const isSelected = wound?.id == selectedWound;
          return (
            <div
              className={`flex cursor-pointer flex-col gap-1 rounded-md p-2 hover:bg-gray-100 ${isSelected ? 'bg-gray-100' : ''}`}
              onClick={() => setWound(wound?.id)}
              key={key}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  {WoundTypeLabels[wound?.wound_type]} -{' '}
                  {wound?.wound_classification || ''}
                </span>
                <MyTag
                  size="small"
                  value={wound?.status}
                  options={[
                    {
                      label: 'Active',
                      value: WoundStatus.ACTIVE,
                      color: Colors.GREEN,
                    },
                    {
                      label: 'Completed',
                      value: WoundStatus.COMPLETED,
                      color: Colors.GRAY,
                    },
                  ]}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-text-secondary text-xs">Location</span>
                <span className="text-text-primary text-xs">
                  {BodyDiagramLabels[wound?.location?.diagram]} -{' '}
                  {wound?.location?.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WoundDetails() {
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
      title: 'Wound Status',
      render: (value, record) => {
        return <div>{WoundRecordStatusLabels[record?.status]}</div>;
      },
    },
    {
      title: 'Coducted by',
      render: () => {
        return (
          <EntityCard
            fullName="Ritesh Gaire - RN"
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
      render: () => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
              variant="outlined"
              size="middle"
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {},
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
  const selectedWound = wounds[0];
  return (
    <div className="hide-scrollbar flex flex-col gap-5 overflow-scroll p-4">
      <div className="flex flex-col gap-2">
        <div className="flex justify-end">
          <MoreOptionMenu
            size="small"
            menu={[
              {
                label: 'Edit',
                onClick: () => {},
              },
              {
                label: 'Archive',
                onClick: () => {},
              },
            ]}
          />
        </div>
        {/* MARK: Wound details */}
        <div className="border-layout-border grid grid-cols-4 gap-2 rounded-md bg-gray-50 p-4">
          <NameValueComponent
            label="Date"
            value={dateFormatter(selectedWound?.date)}
          />
          <NameValueComponent
            label="Classification"
            value={WoundTypeLabels[selectedWound?.wound_type]}
          />
          <NameValueComponent
            label="Wound Classification"
            value={selectedWound?.wound_classification || 'N/A'}
          />
          <NameValueComponent
            label="Location"
            value={`${BodyDiagramLabels[selectedWound?.location?.diagram] || ''} - ${selectedWound?.location?.label}`}
          >
            <Tooltip
              color="white"
              title={
                <div>
                  <ImageMarker
                    disabled
                    type={selectedWound?.location?.diagram}
                    selectedPosition={{
                      type: selectedWound?.location?.diagram,
                      x: selectedWound?.location?.x,
                      y: selectedWound?.location?.y,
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
              value={selectedWound?.additional_information}
            />
          </div>
        </div>
      </div>

      {/* MARK:  wound record */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-base font-medium">Records</span>
          <EditWoundRecord />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={woundRecords} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
