import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type IFluidIntake, type ITableColumns } from '@/interfaces';
import { fluidIntake } from '@/utils/mock/fluidIntakeData';

export default function FluidIntakeChart() {
  const TableColum: ITableColumns<IFluidIntake>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },
    {
      title: 'Fluid Restriction',
      render: (value, record) => {
        return <div>{record?.fluid_restriction}</div>;
      },
    },
    {
      title: 'Target',
      render: (value, record) => {
        return <div>{record?.target}</div>;
      },
    },
    {
      title: 'Status',
      render: (value, record) => {
        return (
          <div className="rounded-lg bg-green-400 p-1 text-xs text-white">
            <div className="text-center">Normal</div>
          </div>
        );
      },
    },
    {
      title: 'Time',
      render: (value, record) => {
        return record.fluid_intake_record.map((intake, index) => (
          <div key={index}>
            <DateFormatter hideDate date={intake.time} showTime />
          </div>
        ));
      },
    },
    {
      title: 'Fluid Type',
      render: (value, record) => {
        return record.fluid_intake_record.map((intake, index) => (
          <div key={index}>{intake.fluid_type.join(', ')}</div>
        ));
      },
    },
    {
      title: 'Intake Amount',
      render: (value, record) => {
        return record.fluid_intake_record.map((intake, index) => (
          <div key={index}>{intake.amount} ml</div>
        ));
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
          {/* <EditFluidBalance /> */}
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={fluidIntake} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
