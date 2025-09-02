import {
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type IAbbey, type ITableColumns } from '@/interfaces';
import { abbeyPainRecords } from '@/utils/mock/abbeyData';
import EditAbbeyPain from './EditAbbeyPain';
import { AbbeyTypeLabels } from '@/utils';

export default function AbbeyPainChart() {
  const TableColum: ITableColumns<IAbbey>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Vocalisation',
      render: (value, record) => {
        return <div>{record?.vocalisation}</div>;
      },
    },

    {
      title: 'Facial Expression',
      render: (value, record) => {
        return <div>{record?.facial_expression}</div>;
      },
    },

    {
      title: 'Body Language Change',
      render: (value, record) => {
        return <div> {record?.body_language_change}</div>;
      },
    },

    {
      title: 'Behavioural Change',
      render: (value, record) => {
        return <div> {record?.behavioural_change}</div>;
      },
    },

    {
      title: 'Physiological Change',
      render: (value, record) => {
        return <div> {record?.physiological_change}</div>;
      },
    },

    {
      title: 'Physical Change',
      render: (value, record) => {
        return <div> {record?.physical_change}</div>;
      },
    },

    {
      title: 'Total Pain Score',
      render: (value, record) => {
        return <div> {record?.total_pain_score}</div>;
      },
    },

    {
      title: 'Type of pain',
      render: (value, record) => {
        return <div> {AbbeyTypeLabels[record?.type_of_pain]}</div>;
      },
    },

    {
      title: 'Action Taken',
      render: (value, record) => {
        return <div>{record?.action_taken?.join(', ')}</div>;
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
    <div className="h-full rounded-md bg-white p-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-end">
          {/* <span className="text-base font-medium">Records</span>  */}
          <EditAbbeyPain />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={abbeyPainRecords} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
