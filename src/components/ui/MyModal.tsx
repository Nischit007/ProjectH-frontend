import { Modal, type ModalProps } from 'antd';

import { AppIcon, type StepController } from '@/interfaces';

import MyButton from './MyButton';

interface IProps extends ModalProps {
  stepConroller?: StepController;
  headerRightChildren?: React.ReactElement;
  autoContentHeight?: boolean;
}

function MyModal({
  title,
  children,
  onCancel,
  width,
  className,
  stepConroller,
  headerRightChildren,
  autoContentHeight,
  ...props
}: IProps) {
  return (
    <Modal
      open
      mask={props?.mask || false}
      width={width}
      centered={props?.centered}
      closable={typeof onCancel === 'function'}
      footer={<></>}
      transitionName={!props?.centered ? 'slide-right-left' : ''}
      maskTransitionName="fade"
      className={`${props?.centered ? '' : 'ant-modal-right'}`}
      title={
        stepConroller ? (
          <StepControllerHeader
            title={title as string}
            stepController={stepConroller}
            rightChildren={headerRightChildren}
          />
        ) : !stepConroller && headerRightChildren ? (
          <div className="flex items-center justify-between">
            <span className="text-base font-medium">{title || ''}</span>
            {headerRightChildren}
          </div>
        ) : (
          title
        )
      }
      onCancel={onCancel}
    >
      <div
        className={`hide-scrollbar ${props?.centered || autoContentHeight ? '' : 'ant-modal-body-full-height'} h-full overflow-scroll px-5 py-4 ${className}`}
      >
        {children}
      </div>
    </Modal>
  );
}

const StepControllerHeader = ({
  stepController,
  title,
  rightChildren,
}: {
  stepController: StepController;
  title?: string;
  rightChildren?: React.ReactElement;
}) => {
  return (
    <div
      style={{
        width: '100%',
      }}
      className="flex w-full items-center justify-between pr-5"
    >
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
      {rightChildren && rightChildren}
    </div>
  );
};
export default MyModal;
