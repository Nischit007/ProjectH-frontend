import { Modal, type ModalProps } from 'antd';
import { Resizable } from 'react-resizable';

import { AppIcon, type StepController } from '@/interfaces';

import MyButton from './MyButton';
import { useRef, useState } from 'react';

interface IProps extends ModalProps {
  stepConroller?: StepController;
  headerRightChildren?: React.ReactElement;
  autoContentHeight?: boolean;
}

function MyModal({
  title,
  children,
  onCancel,
  className,
  stepConroller,
  headerRightChildren,
  autoContentHeight,
  ...props
}: IProps) {
  const [width, setWidth] = useState<number>((props?.width as number) || 500);
  const startXRef = useRef(0);
  const startWidthRef: any = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log('grapped');
    startXRef.current = e.clientX;
    startWidthRef.current = width;

    const handleMouseMove = (e: MouseEvent) => {
      const dx = startXRef.current - e.clientX; // dragging right
      setWidth(Math.max(500, startWidthRef.current + dx)); // min width 500px
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <Modal
      open
      mask={props?.mask || false}
      width={width}
      centered={props?.centered}
      closable={typeof onCancel === 'function'}
      footer={<></>}
      modalRender={(modal) => {
        return <div className="relative">{modal}</div>;
      }}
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
        {!props?.centered && (
          <div
            onMouseDown={(e) => handleMouseDown(e)}
            className="absolute top-0 left-0 h-full w-2 cursor-ew-resize"
          />
        )}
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
