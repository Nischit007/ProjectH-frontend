import { FormType, type StepController } from '@/interfaces';
import { FormTypeLabel } from '@/utils';
import { MyModal } from '@/components';

import { FormRender } from './helpers';

interface Props {
  stepController: StepController;
  type: FormType;
  onClose: () => void;
  id: string;
}
export default function ViewForm({ type, stepController, onClose, id }: Props) {
  return (
    <MyModal
      stepConroller={stepController}
      width={799}
      className="bg-gray-50"
      onCancel={() => onClose()}
      title={FormTypeLabel[type]}
    >
      {FormRender(type, {
        id,
      })}
    </MyModal>
  );
}
