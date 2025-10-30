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
  AsyncState,
  Colors,
  FormStatus,
  SystemModule,
  type Form,
  type IResident,
  type ITableColumns,
} from '@/interfaces';
import {
  FormTypeLabel,
  getNextStepIndex,
  UserDesignationLabels,
} from '@/utils';

import EditForm from './EditForm';
import AuditModal from '../audit/AuditModal';
import { useFormApi } from '@/apiHooks';

export default function FormTab({
  resident,
  list,
  listState,
  selectedKeys,
  setSelectedKey,
  onSuccess,
}: {
  resident: Partial<IResident>;
  list: Form<any>[];
  listState?: AsyncState;
  selectedKeys: number[];
  setSelectedKey: (key: number[]) => void;
  onSuccess: () => void;
}) {
  const { editHandler } = useFormApi();

  const onEditFieldHandler = (payload: Partial<Form<any>>) => {
    editHandler(payload, {
      onSuccess: async () => {
        typeof onSuccess == 'function' && onSuccess();
      },
    });
  };
  const [mode, setMode] = useState<
    'view' | 'edit' | 'version_history' | 'none'
  >('none');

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
    // {
    //   title: 'Number',
    //   render: (value, record) => {
    //     return <div> {record?.form_id || 'N/A'}</div>;
    //   },
    // },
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
      title: 'Reviwed by',
      render: (value, record) => {
        return (
          <EntityCard
            config={{ hideProfile: true }}
            description={
              record?.user?.designation
                ? UserDesignationLabels[record?.user?.designation]
                : ''
            }
            fullName={record?.user?.full_name}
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
                setMode('view');
                setSelectedKey([index]);
              }}
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    setMode('edit');
                    setSelectedKey([index]);
                  },
                },
                {
                  label: 'Version History',
                  onClick: () => {
                    setMode('version_history');
                    setSelectedKey([index]);
                  },
                },
                {
                  label: record?.is_archive ? 'Unarchive' : 'Archive',
                  onClick: () => {
                    onEditFieldHandler({
                      id: record?.id,
                      is_archive: !record?.is_archive,
                    });
                  },
                },
              ]}
            />
          </div>
        );
      },
    },
  ];

  return (
    <>
      <div className="hide-scrollbar h-full overflow-scroll">
        <MyTable
          onRowClickHandler={(data, index) => {
            setMode('view');
            setSelectedKey([index]);
          }}
          rowSelection={{
            onChange: (keys) => {
              setSelectedKey(keys);
            },
            selectedRowKeys: selectedKeys,
          }}
          pagination={{
            pageSize: 10,
          }}
          isLoading={listState === AsyncState.LOADING}
          data={list || []}
          columns={TableColum}
        />
      </div>
      {/* Form view  */}
      {(mode == 'edit' || mode == 'view') && selectedKeys?.length == 1 && (
        <EditForm
          form_id={list[selectedKeys[0] as number]?.id}
          type={list[selectedKeys[0] as number]?.form_type}
          onClose={() => {
            setMode('none');
          }}
          isViewMode={mode == 'view'}
          resident={resident}
          onEditSuccess={() => {
            typeof onSuccess == 'function' && onSuccess();
          }}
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

      {mode == 'version_history' && selectedKeys?.length == 1 && (
        <AuditModal
          id={list[selectedKeys?.[0] as number]?.id}
          type={SystemModule.FORM}
          onClose={() => {
            setMode('none');
          }}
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
    </>
  );
}
