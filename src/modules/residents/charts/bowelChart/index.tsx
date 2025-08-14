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
import EditBowelRecord from './EditBowelRecord';
import {
  BowelColorLabels,
  BowelContinenceStatusLabels,
  BowelOdourLabels,
  BowelQuantityLabels,
  BowelTypeLabels,
  BowelUrgencyLabels,
} from '@/utils';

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
          <div>
            {
              BowelContinenceStatusLabels[
                record?.bowel_opened.continence_status
              ]
            }
          </div>
        );
      },
    },

    {
      title: 'Type of Bowel Movement',
      render: (value, record) => {
        return <div> {BowelTypeLabels[record?.bowel_opened.type]}</div>;
      },
    },

    {
      title: 'Quantity',
      render: (value, record) => {
        return <div> {BowelQuantityLabels[record?.bowel_opened.quantity]}</div>;
      },
    },

    {
      title: 'Colour',
      render: (value, record) => {
        return <div> {BowelColorLabels[record?.bowel_opened.color]}</div>;
      },
    },

    {
      title: 'Odour',
      render: (value, record) => {
        return <div> {BowelOdourLabels[record?.bowel_opened.odour]}</div>;
      },
    },

    {
      title: 'Urgency',
      render: (value, record) => {
        return <div> {BowelUrgencyLabels[record?.bowel_opened.urgency]}</div>;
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
            description={record?.user.designation}
            fullName={record?.user.full_name}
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
    <div className="h-full rounded-md bg-white p-2">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-base font-medium">Records</span>
          <EditBowelRecord />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={bowelRecords} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
