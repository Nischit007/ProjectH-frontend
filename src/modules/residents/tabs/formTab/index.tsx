import { useState } from 'react';

import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
} from '@/components';
import {
  AppIcon,
  Colors,
  FormStatus,
  type Form,
  type ITableColumns,
} from '@/interfaces';
import { FormTypeLabel, getNextStepIndex } from '@/utils';
import { forms } from '@/utils/mock/formData';

import EditForm from './EditForm';
import ViewForm from './ViewForm';

export default function FormTab() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);

  const [openDetails, setOpenDetails] = useState(false);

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
      title: 'Status',
      render: (value, record) => {
        return (
          <div>
            <MyTag
              viewMode
              value={record?.status}
              options={[
                {
                  label: 'Completed',
                  value: FormStatus.COMPLETED,
                  color: Colors.GREEN,
                },
                {
                  label: 'Inprogress',
                  color: Colors.RED,
                  value: FormStatus.INPROGRESS,
                },
              ]}
            />
          </div>
        );
      },
    },

    {
      title: 'Conducted by',
      render: (value, record) => {
        return (
          <EntityCard
            config={{ hideProfile: true }}
            description={record?.conducted_by?.designations?.join(', ')}
            fullName={record?.conducted_by?.fullName}
          />
        );
      },
    },

    {
      title: 'Actions',
      render: (values, record, index) => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
              variant="outlined"
              size="middle"
              onClick={() => {
                setOpenDetails(true);
                setSelectedKey([index]);
              }}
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
          <MyTable
            rowSelection={{
              onChange: (keys) => {
                setSelectedKey(keys);
              },
              selectedRowKeys: selectedKeys,
            }}
            data={forms}
            columns={TableColum}
          />
        </div>
        {openDetails && selectedKeys?.length > 0 && (
          <ViewForm
            id={forms[selectedKeys[0] as number]?.id}
            type={forms[selectedKeys[0] as number]?.type}
            onClose={() => {
              setOpenDetails(false);
            }}
            stepController={{
              total: forms?.length,
              currentIndex: selectedKeys?.[0],
              onChange: (delta) => {
                const nextIndex = getNextStepIndex(
                  delta,
                  forms?.length,
                  selectedKeys?.[0] as number
                );
                setSelectedKey([nextIndex]);
              },
            }}
          />
        )}
      </div>
    </div>
  );
}
