import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  ExpandableText,
  MyButton,
  MyTable,
  MyTag,
  PageLayout,
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  Colors,
  IncidentStatus,
  type Incident,
  AsyncState,
} from '@/interfaces';
import {
  dateFormatter,
  getResidentNameWithTitle,
  IncidentTypeLabels,
} from '@/utils';
import { useIncidentApi } from '@/apiHooks';
import { useAppDispatch } from '@/hooks';
import { IncidentActions } from '@/store';

export default function IncidentPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const { getListHander, editHandler, list, listState } = useIncidentApi();
  const dispatch = useAppDispatch();
  useEffect(() => {
    getListHander();
  }, []);
  const onUpdateFieldHandler = async (
    index: number,
    payload: Partial<Incident>
  ) => {
    const details = list[index];
    await editHandler(
      {
        id: details?.id,
        ...payload,
      },
      {
        onSuccess: async (res) => {
          const tempState = [...list];
          tempState[index] = {
            ...tempState[index],
            ...res?.data,
          };
          dispatch(IncidentActions.setList(tempState));
        },
      }
    );
  };
  const TableColum: ITableColumns<Incident>[] = [
    {
      title: 'Resident',
      render: (value, record) => {
        return (
          <EntityCard
            description={`Room: ${record?.resident?.room}`}
            fullName={getResidentNameWithTitle(record?.resident)}
            profile={record?.resident?.photo}
          />
        );
      },
    },

    {
      title: 'DATE',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'INCIDENT ID',
      render: (value, record) => {
        return <div>{record?.incident_id}</div>;
      },
    },

    {
      title: 'TYPE',
      render: (value, record) => {
        return (
          <div className="whitespace-nowrap">
            {IncidentTypeLabels[record?.incident_type]}
          </div>
        );
      },
    },

    {
      title: 'LOCATION',
      render: (value, record) => {
        return <div>{record?.location_description}</div>;
      },
    },
    {
      title: 'DESCRIPTION',
      render: (value, record) => {
        return <ExpandableText text={record?.description} />;
      },
    },

    {
      title: 'REPORTED',
      render: (value, record) => {
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={dateFormatter(record?.reported_at)}
            fullName={`${record?.reported_by?.full_name}`}
          />
        );
      },
    },
    {
      title: 'Last Completed',
      render: (value, record) => {
        if (!record?.last_completed_at) {
          return <>N/A</>;
        }
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={dateFormatter(record?.last_completed_at)}
            fullName={`${record?.last_completed_by?.full_name || 'N/A'}`}
          />
        );
      },
    },

    {
      title: 'STATUS',
      render: (value, record, index) => {
        return (
          <MyTag
            value={record?.status}
            onChange={(value) => {
              onUpdateFieldHandler(index, {
                status: value,
              });
            }}
            options={[
              {
                label: 'Completed',
                value: IncidentStatus.COMPLETE,
                color: Colors.GREEN,
              },
              {
                label: 'In Progress',
                value: IncidentStatus.INPROGRESS,
                color: Colors.PURPLE,
              },
            ]}
          />
        );
      },
    },
    {
      title: 'Actions',
      render: (values, record) => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
              variant="outlined"
              size="middle"
              onClick={() => {
                navigate(PageLinks.INCIDENT.VIEW(record?.id));
              }}
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    navigate(PageLinks.INCIDENT.EDIT(record?.id));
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
    <PageLayout
      title={{
        moduleName: 'Incidents',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton
            onClick={() => navigate(PageLinks.INCIDENT.CREATE)}
            iconType={AppIcon.ADD}
            name="Create"
            color="primary"
          />
        </div>
      }
    >
      <div className="hide-scrollbar h-full w-full overflow-scroll rounded-lg bg-white p-4">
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
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
