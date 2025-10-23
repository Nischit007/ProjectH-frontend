import { useNavigate, useParams } from 'react-router';

import { MyModal } from '@/components';
import { PageLinks } from '@/constants';
import { EditHomeForm } from '@/contents/home';
import type { Params } from '@/interfaces';
import { useHomeApi } from '@/apiHooks';

export default function EditHomePage() {
  const navigate = useNavigate();
  const { id } = useParams<Params>();
  const { getListHander } = useHomeApi();

  return (
    <MyModal
      onCancel={() => navigate(PageLinks.HOME.LIST)}
      title={id ? 'Edit Home' : 'Create Home'}
    >
      <EditHomeForm
        editId={id}
        onSuccess={async () => {
          navigate(PageLinks.HOME.LIST);
          getListHander();
        }}
      />
    </MyModal>
  );
}
