import { MyButton, MyTable } from '@/components';
import { PageLayout } from '@/components/layouts';
import { AppIconType, type ITableColumns, type IUser } from '@/interfaces';
import { users } from '@/utils/mock/userData';

export default function UserPage() {
  const TableColum: ITableColumns<IUser>[] = [
    {
      title: 'S.N.',
      render: (value, record, index) => {
        return <div>{index + 1}</div>;
      },
    },
    {
      title: 'Name',
      render: (value, record) => {
        return <div>{record?.full_name}</div>;
      },
    },
    {
      title: 'Phone',
      render: (value, record) => {
        return <div>{record?.phone}</div>;
      },
    },
    {
      title: 'Employee Type',
      render: (value, record) => {
        return <div>{record?.employment_type}</div>;
      },
    },
    {
      title: 'Designation',
      render: (value, record) => {
        return <div>{record?.designation}</div>;
      },
    },
  ];
  return (
    <PageLayout
      title={{
        moduleName: 'Users',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton iconType={AppIconType.ADD} name="Create" />
        </div>
      }
    >
      <MyTable data={users} columns={TableColum} />
    </PageLayout>
  );
}
