import { notes } from '@/utils/mock/noteData';

import { NoteComponent } from '@/components';

export default function NoteTab() {
  return (
    <div className="flex h-full flex-col gap-4 overflow-y-scroll">
      {notes.map((item) => (
        <NoteComponent renderContext="resident" key={item?.id} note={item} />
      ))}
    </div>
  );
}
