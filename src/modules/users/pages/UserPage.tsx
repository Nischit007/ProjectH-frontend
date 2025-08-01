import { MyButton } from '@/components';
import { PageLayout } from '@/components/layouts';
import { AppIconType } from '@/interfaces';

export default function UserPage() {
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
      <div>Users</div>
    </PageLayout>
  );
}
