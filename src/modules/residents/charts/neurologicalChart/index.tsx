import {
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  type NeurologicalChart,
} from '@/interfaces';
import { neurological } from '@/utils/mock/neurologicalData';
import EditNeurological from './EditNeurological';
import {
  BehaviorLabels,
  DeliriumIndicatorsLabels,
  LeftArmLabels,
  LeftEyeLabels,
  LeftLegLabels,
  RightArmLabels,
  RightEyeLabels,
  RightLegLabels,
  SpeechLabels,
} from '@/utils';

export default function Neurological() {
  const TableColum: ITableColumns<NeurologicalChart>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Eye Opening',
      render: (value, record) => {
        return <div>{record?.eye_opening}</div>;
      },
    },

    {
      title: 'Verbal Response',
      render: (value, record) => {
        return <div>{record?.verbal_response}</div>;
      },
    },

    {
      title: 'Motor Response',
      render: (value, record) => {
        return <div> {record?.motor_response}</div>;
      },
    },

    {
      title: 'Total',
      render: (value, record) => {
        return <div> {record?.total}</div>;
      },
    },

    {
      title: 'Right Eye Size',
      render: (value, record) => {
        return <div> {record?.right_eye_size}</div>;
      },
    },
    {
      title: 'Left Eye Size',
      render: (value, record) => {
        return <div> {record?.left_eye_size}</div>;
      },
    },

    {
      title: 'Right Eye',
      render: (value, record) => {
        return <div> {RightEyeLabels[record?.right_eye_reaction]}</div>;
      },
    },

    {
      title: 'Left Eye',
      render: (value, record) => {
        return <div> {LeftEyeLabels[record?.left_eye_reaction]}</div>;
      },
    },

    {
      title: 'Right Arm',
      render: (value, record) => {
        return <div> {RightArmLabels[record?.right_arm]}</div>;
      },
    },

    {
      title: 'Left Arm',
      render: (value, record) => {
        return <div>{LeftArmLabels[record?.left_arm]}</div>;
      },
    },

    {
      title: 'Right Leg',
      render: (value, record) => {
        return <div>{RightLegLabels[record?.right_leg]}</div>;
      },
    },

    {
      title: 'Left Leg',
      render: (value, record) => {
        return <div>{LeftLegLabels[record?.left_leg]}</div>;
      },
    },

    {
      title: 'Speech',
      render: (value, record) => {
        return <div>{SpeechLabels[record?.speech]}</div>;
      },
    },

    {
      title: 'Behavior',
      render: (value, record) => {
        return <div>{BehaviorLabels[record?.behavior]}</div>;
      },
    },

    {
      title: 'Delirium Indicators',
      render: (value, record) => {
        return (
          <div>{DeliriumIndicatorsLabels[record?.delirium_indicators]}</div>
        );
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
    <div className="h-full rounded-md bg-white p-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-end">
          {/* <span className="text-base font-medium">Records</span>  */}
          <EditNeurological />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={neurological} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
