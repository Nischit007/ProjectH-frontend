import type { ModalProps } from 'antd';
import { Modal } from 'antd';

interface IProps extends ModalProps {}

function MyModal({ title, children, onCancel, width, className }: IProps) {
  return (
    <Modal
      open
      mask={false}
      width={width}
      closable={typeof onCancel === 'function'}
      footer={<></>}
      title={title}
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

export default MyModal;
