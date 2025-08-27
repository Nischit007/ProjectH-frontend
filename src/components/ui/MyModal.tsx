import { Modal, type ModalProps } from 'antd';

import { AppIcon, type StepController } from '@/interfaces';

import MyButton from './MyButton';

interface IProps extends ModalProps {
  stepConroller?: StepController;
}

function MyModal({
  title,
  children,
  onCancel,
  width,
  className,
  stepConroller,
}: IProps) {
  return (
    <Modal
      open
      mask={false}
      width={width}
      closable={typeof onCancel === 'function'}
      footer={<></>}
      title={
        stepConroller ? (
          <StepControllerHeader
            title={title as string}
            stepController={stepConroller}
          />
        ) : (
          title
        )
      }
      onCancel={onCancel}
    >
      <div
        className={`hide-scrollbar h-full overflow-scroll px-5 py-4 ${className}`}
      >
        {children}
      </div>
    </Modal>
  );
}

const StepControllerHeader = ({
  stepController,
  title,
}: {
  stepController: StepController;
  title?: string;
}) => {
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <MyButton
          color="primary"
          iconType={AppIcon.UP}
          size="middle"
          onClick={() => stepController?.onChange(-1)}
        />
        <MyButton
          color="primary"
          size="middle"
          iconType={AppIcon.DOWN}
          onClick={() => stepController?.onChange(1)}
        />
      </div>
      <div className="flex flex-col">
        <span className="text-base font-medium">{title || ''}</span>
        <span className="text-text-secondary text-xs font-medium">
          {(stepController?.currentIndex as number) + 1} of{' '}
          {stepController?.total} Entries
        </span>
      </div>
    </div>
  );
};
export default MyModal;
