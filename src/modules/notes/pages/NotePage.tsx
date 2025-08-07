import { AppIcon } from '@/interfaces';
import { notes } from '@/utils/mock/noteData';
import { PageLayout, MyButton } from '@/components';

import { NoteComponent } from '../components';

export default function NotePage() {
  return (
    <PageLayout
      title={{
        moduleName: 'Notes',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton color="primary" iconType={AppIcon.ADD} name="Add" />
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        {notes.map((item) => (
          <NoteComponent key={item?.id} note={item} />
        ))}
      </div>
    </PageLayout>
  );
}
