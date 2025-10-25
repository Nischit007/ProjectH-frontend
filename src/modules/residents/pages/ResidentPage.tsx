import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
  PageLayout,
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  type IResident,
  AsyncState,
  SystemModule,
} from '@/interfaces';
import { useResidentApi } from '@/apiHooks';
import { useAppDispatch, useAuthorization } from '@/hooks';
import { ResidentActions } from '@/store';
import {
  getNextStepIndex,
  getResidentNameWithTitle,
  getResidentStatusOptions,
} from '@/utils';

import { ResidentGroupOptions } from '../helpers';
import AuditModal from '@/contents/audit/AuditModal';
import { exportResidentsToExcel } from '@/utils/excel';

export default function ResidentPage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const [mode, setMode] = useState<'none' | 'version_history'>('none');
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentHome } = useAuthorization();
  const { getListHander, list, listState, editHandler } = useResidentApi();

  useEffect(() => {
    getListHander();
  }, [currentHome?.id]);

  const onUpdateHandler = async (id: string, payload: any) => {
    await editHandler(id, payload, {
      onSuccess: async (res) => {
        const tempList = [...list];
        const index = tempList?.findIndex((e) => e?.id == id);
        tempList[index] = res?.data;
        dispatch(ResidentActions.setResidentList(tempList));
      },
    });
  };

  const TableColum: ITableColumns<IResident>[] = [
    {
      title: 'Full Name',
      render: (value, record) => {
        return (
          <EntityCard
            description={`Floor: ${record?.floor?.name || 'N/A'}  Room: ${record?.room || 'N/A'}`}
            fullName={getResidentNameWithTitle(record)}
            profile={record?.photo}
          />
        );
      },
    },
    {
      title: 'Contact',
      render: (value, record) => {
        return <div>{record?.contact}</div>;
      },
    },
    {
      title: 'Admission',
      render: (value, record) => {
        return <DateFormatter date={record?.admission_date} showTime />;
      },
    },
    {
      title: 'Group',
      render: (value, record) => {
        return (
          <MyTag
            onChange={async (value) => {
              await onUpdateHandler(`${record?.id}`, {
                groups: value,
              });
            }}
            multipleValue
            maxTagCount={3}
            styles={{
              width: '250px',
            }}
            value={record?.groups}
            options={ResidentGroupOptions}
          />
        );
      },
    },
    {
      title: 'Status',
      render: (value, record) => {
        return (
          <MyTag
            value={record?.status}
            onChange={async (value) => {
              await onUpdateHandler(record?.id, {
                status: value,
              });
            }}
            options={getResidentStatusOptions()}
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
              onClick={() => navigate(PageLinks.RESIDENT.DETAILS(record.id))}
              variant="outlined"
              size="middle"
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    navigate(PageLinks.RESIDENT.EDIT(record.id));
                  },
                },
                {
                  label: 'Version History',
                  onClick: () => {
                    setSelectedKey([index]);
                    setMode('version_history');
                  },
                },
                {
                  label: 'Archive',
                  onClick: async () => {
                    await onUpdateHandler(record?.id, {
                      isArchive: record?.isArchive,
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
    <PageLayout
      title={{
        moduleName: 'Residents',
        pageName: 'List',
      }}
      rightChildren={
        <div className="flex items-center gap-2">
          {list?.length > 0 && (
            <MyButton
              onClick={() => exportResidentsToExcel(list)}
              name="Export to XLSX"
              color="primary"
              iconType={AppIcon.EXCEL}
              variant="outlined"
              size="middle"
            />
          )}
          <MyButton
            onClick={() => navigate(PageLinks.RESIDENT.CREATE)}
            iconType={AppIcon.ADD}
            name="Resident"
            size="middle"
            color="primary"
          />
        </div>
      }
    >
      <div className="h-full overflow-x-scroll rounded-lg bg-white p-4">
        <MyTable
          rowSelection={{
            onChange: (keys) => {
              setSelectedKey(keys);
            },
            selectedRowKeys: selectedKeys,
          }}
          isLoading={listState === AsyncState.LOADING}
          data={list}
          columns={TableColum}
          pagination={{
            pageSize: 10,
          }}
        />
        {selectedKeys?.length == 1 && mode == 'version_history' && (
          <AuditModal
            onClose={() => {
              setMode('none');
            }}
            type={SystemModule.RESIDENT}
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
            id={list[selectedKeys?.[0]]?.id}
          />
        )}
      </div>
    </PageLayout>
  );
}
