import { useRef } from 'react';

import { AppIcon, FormType, type StepController } from '@/interfaces';
import { FormTypeLabel } from '@/utils';
import { MyButton, MyModal } from '@/components';

import { FormRender } from './helpers';
import { useReactToPrint } from 'react-to-print';

interface Props {
  stepController: StepController;
  type: FormType;
  onClose: () => void;
  id: string;
}
export default function ViewForm({ type, stepController, onClose, id }: Props) {
  const contentRef = useRef<HTMLDivElement>(null);
  const printFn = useReactToPrint({
    contentRef,
    bodyClass: 'p-8',
  });
  return (
    <MyModal
      stepConroller={stepController}
      width={799}
      className="bg-gray-50"
      onCancel={() => onClose()}
      headerRightChildren={
        <>
          <MyButton
            iconType={AppIcon.PRINT}
            variant="outlined"
            size="middle"
            onClick={() => printFn()}
          />
        </>
      }
      title={FormTypeLabel[type]}
    >
      <div ref={contentRef}>
        {FormRender(type, {
          id,
        })}
      </div>
    </MyModal>
  );
}
