import {
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type IBowel, type ITableColumns } from '@/interfaces';
import { bowelRecords } from '@/utils/mock/bowelData';
import {
  BowelColorLabels,
  BowelContinenceStatusLabels,
  BowelOdourLabels,
  BowelQuantityLabels,
  BowelTypeLabels,
  BowelUrgencyLabels,
} from '@/utils';

import EditBowelRecord from './EditBowelRecord';

export default function BowelChart() {
  const TableColum: ITableColumns<IBowel>[] = [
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
          <div>{BowelContinenceStatusLabels[record.continence_status]}</div>
        );
      },
    },

    {
      title: 'Type of Bowel Movement',
      render: (value, record) => {
        return (
          <div>
            {BowelTypeLabels[record.type]}-{''} {record?.classification}
          </div>
        );
      },
    },

    {
      title: 'Quantity',
      render: (value, record) => {
        return <div> {BowelQuantityLabels[record.quantity]}</div>;
      },
    },

    {
      title: 'Colour',
      render: (value, record) => {
        return <div> {BowelColorLabels[record.color]}</div>;
      },
    },

    {
      title: 'Odour',
      render: (value, record) => {
        return <div> {BowelOdourLabels[record.odour]}</div>;
      },
    },

    {
      title: 'Urgency',
      render: (value, record) => {
        return <div> {BowelUrgencyLabels[record.urgency]}</div>;
      },
    },

    {
      title: 'Additional Comments',
      render: (value, record) => {
        return <ExpandableText text={record?.notes} />;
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
            description={record?.user.designations?.join(', ')}
            fullName={record?.user.fullName}
          />
        );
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

  return (
    <div className="hide-scroll h-full overflow-scroll rounded-md bg-white p-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-end">
          {/* <span className="text-base font-medium">Records</span> */}
          <EditBowelRecord />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={bowelRecords} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
