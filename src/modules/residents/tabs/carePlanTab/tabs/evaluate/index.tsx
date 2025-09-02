import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
  ExpandableText,
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  type ICareplanEvalute,
} from '@/interfaces';
import { careplanEvaluations } from '@/utils/mock/careplanEvaluteData';
import EditEvaluate from './EditEvaluate';

export default function CareplanEvaluationPage() {
  const TableColum: ITableColumns<ICareplanEvalute>[] = [
    {
      title: 'Evaluation Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },

    {
      title: 'Next Evaluation Due',
      render: (value, record) => {
        return <DateFormatter date={record?.next_evaluation_due} />;
      },
    },

    {
      title: 'Note',
      render: (value, record) => {
        return <ExpandableText text={record?.note} />;
      },
    },

    {
      title: 'Staff',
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
    <div className="">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-end">
          <EditEvaluate />
        </div>
        <MyTable data={careplanEvaluations} columns={TableColum} />
      </div>
    </div>
  );
}
