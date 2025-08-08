import { MyModal } from '@/components';
import { PageLinks } from '@/constants';
import { useNavigate } from 'react-router';

export default function EditTaskPage() {
  const navigate = useNavigate();
  return (
    <MyModal onCancel={() => navigate(PageLinks.TASK.LIST)} title="Create Task">
      <div className="h-full rounded-lg bg-white p-4"></div>
    </MyModal>
  );
}
