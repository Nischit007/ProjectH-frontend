import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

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
  AsyncState,
  Colors,
  FormStatus,
  Params,
  type Form,
  type ITableColumns,
} from '@/interfaces';
import { FormTypeLabel, getNextStepIndex } from '@/utils';
import { useFormApi, useResidentApi } from '@/apiHooks';

import EditForm from './EditForm';

export default function FormTab() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);

  const [openDetails, setOpenDetails] = useState(false);
  const [editFormId, setEditFormId] = useState('');
  const { id } = useParams<Params>();

  const { list, listState, getListHander } = useFormApi();
  const { details: resident } = useResidentApi();

  useEffect(() => {
    if (!id) return;

    getListHander(id);
  }, [id]);

  const TableColum: ITableColumns<Form<any>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Category',
      render: (value, record) => {
        return <div>{FormTypeLabel[record?.form_type]}</div>;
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
            description={record?.conducted_by?.designation}
            fullName={record?.conducted_by?.full_name}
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
                  onClick: () => {
                    setEditFormId(record?.id);
                  },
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
    <div className="hide-scrollbar flex h-full flex-col gap-2 overflow-scroll rounded-md bg-white p-4">
      <div className="flex items-center justify-end">
        <EditForm
          onClose={() => {
            setEditFormId('');
          }}
          form_id={editFormId}
          resident={resident}
        />
      </div>
      <div className="hide-scrollbar h-full overflow-scroll">
        <MyTable
          rowSelection={{
            onChange: (keys) => {
              setSelectedKey(keys);
            },
            selectedRowKeys: selectedKeys,
          }}
          isLoading={listState === AsyncState.LOADING}
          data={list || []}
          columns={TableColum}
        />
      </div>
      {/* Form view  */}
      {openDetails && selectedKeys?.length > 0 && (
        <EditForm
          form_id={list[selectedKeys[0] as number]?.id}
          type={list[selectedKeys[0] as number]?.form_type}
          onClose={() => {
            setOpenDetails(false);
          }}
          isViewMode
          resident={resident}
          stepController={{
            total: list?.length,
            currentIndex: selectedKeys?.[0],
            onChange: (delta) => {
              const nextIndex = getNextStepIndex(
                delta,
                list?.length,
                selectedKeys?.[0] as number
              );
              setSelectedKey([nextIndex]);
            },
          }}
        />
      )}
    </div>
  );
}
