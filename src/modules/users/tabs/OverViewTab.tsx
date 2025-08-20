import { DateFormatter, MyTable, MyTag } from '@/components';
import { type ITableColumns, Colors, UserStatus } from '@/interfaces';
import { users } from '@/utils/mock/userData';

export default function OverViewTab() {
  type CertificationItem = {
    certification: string;
    status: UserStatus;
    issue_date: Date;
    expiry_date: Date;
    issued_by: string;
  };

  const TableColum: ITableColumns<CertificationItem>[] = [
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
        return <DateFormatter date={record.issue_date} />;
      },
    },
    {
      title: 'Expiry Date',
      render: (value, record) => {
        return <DateFormatter date={record.expiry_date} />;
      },
    },
    {
      title: 'Issued By',
      render: (value, record) => {
        return <div>{record?.issued_by}</div>;
      },
    },
  ];
  return (
    <div className="flex h-full flex-col gap-2 rounded-lg bg-white p-4">
      <h3 className="font-semibold">Certification Summary</h3>
      <MyTable
        data={users[0]?.certification_summary || []}
        columns={TableColum}
      />
    </div>
  );
}
