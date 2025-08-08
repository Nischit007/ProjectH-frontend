import { useNavigate } from 'react-router';

import { MyModal } from '@/components';
import { PageLinks } from '@/constants';

export default function EditIncidentPage() {
  const navigate = useNavigate();
  return (
    <MyModal
      onCancel={() => navigate(PageLinks.INCIDENT.LIST)}
      title="Create Incident"
    >
      <div className="h-full rounded-lg bg-white p-4"></div>
    </MyModal>
  );
}
