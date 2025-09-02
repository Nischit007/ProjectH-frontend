import { DateFormatter, MyTable, MyTag } from '@/components';
import {
  type ITableColumns,
  type IUser,
  CertificateStatus,
  Colors,
} from '@/interfaces';
import { users } from '@/utils/mock/userData';

export default function OverViewTab() {
  const TableColum: ITableColumns<
    NonNullable<IUser['certificationSummary']>[number]
  >[] = [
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
                value: CertificateStatus.ACTIVE,
                color: Colors.GREEN,
              },
              {
                label: 'Expired',
                value: CertificateStatus.EXPIRED,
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
        return <DateFormatter date={record.issueDate} />;
      },
    },
    {
      title: 'Expiry Date',
      render: (value, record) => {
        return <DateFormatter date={record.expiryDate} />;
      },
    },
    {
      title: 'Issued By',
      render: (value, record) => {
        return <div>{record?.issuedBy}</div>;
      },
    },
  ];
  return (
    <div className="flex h-full flex-col gap-2 rounded-lg bg-white p-4">
      <h3 className="font-semibold">Certification Summary</h3>
      <MyTable
        data={users[0]?.certificationSummary || []}
        columns={TableColum}
      />
    </div>
  );
}
