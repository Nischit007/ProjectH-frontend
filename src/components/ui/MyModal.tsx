import type { ModalProps } from 'antd';
import { Modal } from 'antd';

interface IProps extends ModalProps {}

function MyModal({ title, children, onCancel, width }: IProps) {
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
      {children}
    </Modal>
  );
}

export default MyModal;
