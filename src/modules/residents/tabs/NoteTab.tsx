import { NoteComponent } from '@/components';

export default function NoteTab() {
  return (
    <div className="flex h-full flex-col gap-4 overflow-y-scroll">
      {[]?.map((item, key) => (
        <NoteComponent renderContext="resident" key={key} note={item} />
      ))}
    </div>
  );
}
