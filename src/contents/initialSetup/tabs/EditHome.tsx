import { EditHomeForm } from '@/contents/home';

export default function EditHome({ onSuccess }: { onSuccess: () => void }) {
  return <EditHomeForm onSuccess={onSuccess} />;
}
