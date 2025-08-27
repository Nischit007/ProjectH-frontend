import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type IFluidBalance, type ITableColumns } from '@/interfaces';
import { fluidBalance } from '@/utils/mock/fluidBalanceData';
import EditFluidBalance from './EditFluidBalance';

export default function FluidBalanceChart() {
  const TableColum: ITableColumns<IFluidBalance>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },
    {
      title: 'Intake Time',
      render: (value, record) => {
        return record.fluid_intake.map((intake, index) => (
          <div key={index}>
            <DateFormatter hideDate date={intake.time} showTime />
          </div>
        ));
      },
    },
    {
      title: 'Intake Type',
      render: (value, record) => {
        return record.fluid_intake.map((intake, index) => (
          <div key={index}>{intake.intake_type.join(', ')}</div>
        ));
      },
    },
    {
      title: 'Intake Amount',
      render: (value, record) => {
        return record.fluid_intake.map((intake, index) => (
          <div key={index}>{intake.amount} ml</div>
        ));
      },
    },
    {
      title: 'Intake Comment',
      render: (value, record) => {
        return record.fluid_intake.map((intake, index) => (
          <div key={index}>{intake.comment}</div>
        ));
      },
    },
    {
      title: 'Output Time',
      render: (value, record) => {
        return record.fluid_output.map((output, index) => (
          <div key={index}>
            <DateFormatter hideDate date={output.time} showTime />
          </div>
        ));
      },
    },
    {
      title: 'Output Type',
      render: (value, record) => {
        return record.fluid_output.map((output, index) => (
          <div key={index}>{output.output_type.join(', ')}</div>
        ));
      },
    },
    {
      title: 'Output Amount',
      render: (value, record) => {
        return record.fluid_output.map((output, index) => (
          <div key={index}>{output.amount} ml</div>
        ));
      },
    },
    {
      title: 'Output Comment',
      render: (value, record) => {
        return record.fluid_output.map((output, index) => (
          <div key={index}>{output.comment}</div>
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
          <EditFluidBalance />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={fluidBalance} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
