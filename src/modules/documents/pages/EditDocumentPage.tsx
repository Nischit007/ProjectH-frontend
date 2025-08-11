import { MyModal } from '@/components';
import { PageLinks } from '@/constants';
import { useNavigate } from 'react-router';

export default function EditDocumentPage() {
  const navigate = useNavigate();
  return (
    <MyModal onCancel={() => navigate(PageLinks.DOCUMENT.LIST)} title="Create Document">
      <div className="h-full rounded-lg bg-white p-4"></div>
    </MyModal>
  );
}

