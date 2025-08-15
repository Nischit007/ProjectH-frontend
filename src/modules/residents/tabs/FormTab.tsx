import { useState } from 'react';

import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
} from '@/components';
import { Forms } from '@/constants';
import { AppIcon, FormType, type Form, type ITableColumns } from '@/interfaces';
import { FormTypeLabel } from '@/utils';
import { forms } from '@/utils/mock/formData';

export default function FormTab() {
  const [selectedForm, setSelectedForm] = useState<FormType>(
    FormType.ABOUT_ME_ASSESSMENT
  );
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
          <div className="border-layout-border flex items-center gap-2 rounded-md border bg-gray-100 p-1">
            <MyTag
              styles={{
                minWidth: 200,
              }}
              value={selectedForm}
              onChange={(e: any) => setSelectedForm(e)}
              options={Forms?.map((e) => ({
                label: e?.name,
                value: e?.key,
              }))}
            />
            <MyButton name="Create" size="middle" color="primary" />
          </div>
        </div>
        <div className="">
          <MyTable data={forms} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
