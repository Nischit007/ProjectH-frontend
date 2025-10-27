import { useUserApi } from '@/apiHooks';
import { DateFormatter, MyTable, MyTag } from '@/components';
import {
  type ITableColumns,
  type IUser,
  CertificateStatus,
  Colors,
} from '@/interfaces';

export default function OverViewTab() {
  const { details } = useUserApi();
  const TableColum: ITableColumns<
    NonNullable<IUser['certification_summary']>[number]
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
            viewMode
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
        data={details?.certification_summary || []}
        columns={TableColum}
      />
    </div>
  );
}
