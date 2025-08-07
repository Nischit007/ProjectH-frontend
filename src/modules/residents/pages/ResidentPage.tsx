import { useState } from 'react';
import { useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import { residents } from '@/utils/mock/residentData';
import { PageLayout } from '@/components/layouts';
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
  type ITableColumns,
  Colors,
  type IResident,
  ResidentGroupEnum,
  ResidentStatusEnum,
} from '@/interfaces';

export default function ResidentPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const TableColum: ITableColumns<IResident>[] = [
    {
      title: 'Full Name',
      render: (value, record) => {
        return (
          <EntityCard
            description={record?.room}
            fullName={record?.full_name}
            profile={record?.photo}
          />
        );
      },
    },
    {
      title: 'Contact',
      render: (value, record) => {
        return <div>{record?.phone}</div>;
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
            multipleValue
            maxTagCount={3}
            styles={{
              width: '250px',
            }}
            value={record?.group}
            options={[
              {
                label: 'Respite',
                value: ResidentGroupEnum.RESPITE,
                color: Colors.PURPLE,
              },
              {
                label: 'Permanent',
                value: ResidentGroupEnum.PERMANENT,
                color: Colors.ORANGE,
              },
              {
                label: 'Transitional',
                value: ResidentGroupEnum.TRANSITIONAL,
                color: Colors.GREEN,
              },
              {
                label: 'Palliative',
                value: ResidentGroupEnum.PALLIATIVE,
                color: Colors.PINK,
              },
              {
                label: 'Dementia Specific',
                value: ResidentGroupEnum.DEMENTIA_SPECIFIC,
                color: Colors.YELLOW,
              },
            ]}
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
            options={[
              {
                label: 'Active',
                value: ResidentStatusEnum.ACTIVE,
                color: Colors.GREEN,
              },
              {
                label: 'Deseased',
                value: ResidentStatusEnum.DECEASED,
                color: Colors.AMBER,
              },
              {
                label: 'Discharged',
                value: ResidentStatusEnum.DISCHARGED,
                color: Colors.ORANGE,
              },
              {
                label: 'Hospital',
                value: ResidentStatusEnum.HOSPITAL,
                color: Colors.PINK,
              },
              {
                label: 'Social Leave',
                value: ResidentStatusEnum.SOCIAL_LEAVE,
                color: Colors.RED,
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
        moduleName: 'Residents',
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
          data={residents}
          columns={TableColum}
        />
      </div>
    </PageLayout>
  );
}
