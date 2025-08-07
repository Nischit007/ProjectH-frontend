import { MyButton, PageLayout } from '@/components';
import { AppIcon } from '@/interfaces';

export default function TaskPage() {
  return (
    <PageLayout
      title={{
        moduleName: 'Tasks',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton color="primary" iconType={AppIcon.ADD} name="Add" />
        </div>
      }
    >
      <div>Task</div>
    </PageLayout>
  );
}
