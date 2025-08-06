import { useNavigate } from 'react-router';

import { MyModal } from '@/components';
import { PageLinks } from '@/constants';

export default function EditUserPage() {
  const navigate = useNavigate();
  return (
    <MyModal
      onCancel={() => navigate(PageLinks.USER.LIST)}
      open
      title="Create User"
    >
      <div></div>
    </MyModal>
  );
}
