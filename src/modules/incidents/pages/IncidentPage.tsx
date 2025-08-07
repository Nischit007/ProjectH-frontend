import { useState } from 'react';
import { useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import { incidents } from '@/utils/mock/incidentData';
import { PageLayout } from '@/components/layouts';
import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  Colors,
 
} from '@/interfaces';
import { IncidentStatus, type IIncident } from '@/interfaces/incident.interface';


export default function IncidentPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const TableColum: ITableColumns<IIncident>[] = [
    {
        title: 'Resident',
        render: (value, record) => {
          return (
            <EntityCard
              description={record?.resident?.room}
              fullName={record?.resident?.full_name}
              profile={record?.resident?.photo}
            />
          );
        },
      },
   
    {
      title: 'DATE',
      render: (value, record) => {
        return <DateFormatter date={record?.created_at} showTime />;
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
          return <div> {record?.incident_type}</div>;
        },
      },


    {
        title: 'LOCATION',
        render: (value, record) => {
          return <div>{record?.location}</div>;
        },
      },

      {
        title: 'DESCRIPTION',
        render: (value, record) => {
          return <div>{record?.description}</div>;
        },
      },

      {
        title: 'REPORTED BY',
        render: (value, record) => {
          return <div>{record?.user.full_name}-{record?.user.designation}</div>;
        },
      },
  
    {
      title: 'STATUS',
      render: (value, record) => {
        return (
          <MyTag
            value={record?.status}
            options={[
              {
                label: 'Completed',
                value: IncidentStatus.COMPLETED,
                color: Colors.GREEN,
              },
              {
                label: 'In Progress',
                value: IncidentStatus.INPROGRESS,
                color: Colors.AMBER,
              },
             
            ]}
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
    <PageLayout
      title={{
        moduleName: 'Incidents',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton
            onClick={() => navigate(PageLinks.RESIDENT.CREATE)}
            iconType={AppIcon.ADD}
            name="Create"
            color="primary"
          />
        </div>
      }
    >
      <div className="h-full rounded-lg bg-white p-4">
        <MyTable
          rowSelection={{
            onChange: (keys) => {
              setSelectedKey(keys);
            },
            selectedRowKeys: selectedKeys,
          }}
          data={incidents}
          columns={TableColum}
        />
      </div>
    </PageLayout>
  );
}
