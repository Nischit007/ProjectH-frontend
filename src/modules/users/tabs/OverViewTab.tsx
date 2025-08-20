import { DateFormatter, MoreOptionMenu, MyTable, MyTag } from '@/components';
import {
  type ITableColumns,
  Colors,
  UserStatus,
  type ICertification,
} from '@/interfaces';
import { userCertification } from '@/utils/mock/userCertificationData';

export default function OverViewTab() {
  const TableColum: ITableColumns<ICertification>[] = [
    {
      title: 'Certification',
      render: (value, record) => {
        return <div>{record?.certification}</div>;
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
                value: UserStatus.ACTIVE,
                color: Colors.GREEN,
              },
              {
                label: 'Expired',
                value: UserStatus.EXPIRED,
                color: Colors.RED,
              },
            ]}
          />
        );
      },
    },
    {
      title: 'Issue Date',
      render: (value, record) => {
        return <DateFormatter date={record?.issue_date} />;
      },
    },
    {
      title: 'Expiry Date',
      render: (value, record) => {
        return <DateFormatter date={record?.expiry_date} />;
      },
    },
    {
      title: 'Issued By',
      render: (value, record) => {
        return <div>{record?.issued_by}</div>;
      },
    },
    {
      title: 'Actions',
      render: (values, record) => {
        return (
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
        );
      },
    },
  ];
  return (
    <div className="flex h-full flex-col gap-2 rounded-lg bg-white p-4">
      <h3 className="font-semibold">Certification Summary</h3>
      <MyTable data={userCertification} columns={TableColum} />
    </div>
  );
}
