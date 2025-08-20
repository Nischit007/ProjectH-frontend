import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type Form, type ITableColumns } from '@/interfaces';
import { FormTypeLabel } from '@/utils';
import { forms } from '@/utils/mock/formData';

import EditForm from './EditForm';

export default function FormTab() {
  const TableColum: ITableColumns<Form>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.last_update} showTime />;
      },
    },

    {
      title: 'Category',
      render: (value, record) => {
        return <div>{FormTypeLabel[record?.type]}</div>;
      },
    },

    {
      title: 'Number',
      render: (value, record) => {
        return <div> {record?.number}</div>;
      },
    },

    {
      title: 'Conducted by',
      render: (value, record) => {
        return (
          <EntityCard
            config={{ hideProfile: true }}
            description={record?.conducted_by?.designation}
            fullName={record?.conducted_by?.full_name}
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
          <EditForm />
        </div>
        <div className="">
          <MyTable data={forms} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
