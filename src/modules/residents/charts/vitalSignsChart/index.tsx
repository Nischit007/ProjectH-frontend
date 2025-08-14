import {
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type ITableColumns, type IVitalSign } from '@/interfaces';

import { vitalSigns } from '@/utils/mock/vitalData';
import EditVitalSigns from './EditVitalSigns';

export default function VitalSign() {
  const TableColum: ITableColumns<IVitalSign>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Temperature',
      render: (value, record) => {
        return <div>{record?.temperature}</div>;
      },
    },

    {
      title: 'Heart Rate',
      render: (value, record) => {
        return <div> {record?.heart_rate}</div>;
      },
    },

    {
      title: 'Respiratory Rate',
      render: (value, record) => {
        return <div> {record?.respiratory_rate}</div>;
      },
    },

    {
      title: 'Blood Pressure (Systolic)',
      render: (value, record) => {
        return <div> {record?.blood_pressure?.systolic}</div>;
      },
    },

    {
      title: 'Blood Pressure (Diastolic)',
      render: (value, record) => {
        return <div> {record?.blood_pressure?.diastolic}</div>;
      },
    },

    {
      title: 'O₂ Saturation',
      render: (value, record) => {
        return <div> {record?.o2_saturation}</div>;
      },
    },

    {
      title: 'Oxygen Therapy',
      render: (value, record) => {
        return <div> {record?.oxygen_therapy}</div>;
      },
    },

    {
      title: 'O₂ flow Rate',
      render: (value, record) => {
        return <div> {record?.o2_flow_rate}</div>;
      },
    },

    {
      title: 'Weight',
      render: (value, record) => {
        return <div> {record?.weight}</div>;
      },
    },

    {
      title: 'BGL',
      render: (value, record) => {
        return <div> {record?.bgl}</div>;
      },
    },

    {
      title: 'Conscious State',
      render: (value, record) => {
        return <div> {record?.conscious_state}</div>;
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
          <EditVitalSigns />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={vitalSigns} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
