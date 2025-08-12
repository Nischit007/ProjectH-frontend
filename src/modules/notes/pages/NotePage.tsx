import { Outlet, useNavigate } from 'react-router';

import { AppIcon } from '@/interfaces';
import { notes } from '@/utils/mock/noteData';
import { PageLayout, MyButton } from '@/components';
import { NoteComponent } from '../components';
import { PageLinks } from '@/constants';

export default function NotePage() {
  const navigate = useNavigate();
  return (
    <PageLayout
      title={{
        moduleName: 'Notes',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton
            onClick={() => navigate(PageLinks.NOTE.CREATE)}
            color="primary"
            iconType={AppIcon.ADD}
            name="Add"
          />
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        {notes.map((item) => (
          <NoteComponent key={item?.id} note={item} />
        ))}
        <Outlet />
      </div>
    </PageLayout>
  );
}
