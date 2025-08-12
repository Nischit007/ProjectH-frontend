import { useState } from 'react';

import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
  NameValueComponent,
} from '@/components';
import { woundRecords, wounds } from '@/utils/mock/woundData';

import { EditWoundChart, EditWoundRecord } from './modals';
import { dateFormatter, WoundTypeLabels } from '@/utils';
import {
  AppIcon,
  Colors,
  WoundStatus,
  type ITableColumns,
  type IWoundRecord,
} from '@/interfaces';

export default function WoundChart() {
  const [selectedWound, setWound] = useState<string>('');
  return (
    <div className="grid h-full grid-cols-[300px_1fr] gap-5 rounded-md bg-white p-4">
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
    <div className="flex flex-col gap-2">
      <EditWoundChart />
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
      <div className="flex flex-col gap-1">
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
                  {wound?.location?.diagram} - {wound?.location?.label}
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
          <div>
            {record?.size?.length}mm x {record?.size?.width}mm x
            {record?.size?.depth}mm
          </div>
        );
      },
    },
    {
      title: 'Pain level',
      render: (value, record) => {
        return <div>{record?.pain_level}</div>;
      },
    },
    {
      title: 'Wound Status',
      render: (value, record) => {
        return <div>{record?.status}</div>;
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
    <div className="hide-scrollbar flex flex-col gap-2 overflow-x-scroll">
      <div>
        <NameValueComponent
          label="Date"
          value={dateFormatter(selectedWound?.date)}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-base font-medium">Records</span>
        <EditWoundRecord />
      </div>
      <div className="overflow-x-scroll">
        <MyTable data={woundRecords} columns={TableColum} />
      </div>
    </div>
  );
}
