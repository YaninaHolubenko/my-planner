import Button from './Button';
import Modal from './Modal';
import './ConfirmModal.css';

const ConfirmModal = ({ title, itemName, isLoading = false, loadingText, onConfirm, onClose }) => {
  const handleClose = () => {
    if (!isLoading) {
      onClose();
    }
  };

  return (
    <Modal title={title} onClose={handleClose}>
      {itemName && <p className="confirm-item">{itemName}</p>}

      <div className="button-row">
        <Button onClick={handleClose} disabled={isLoading} autoFocus>
          No
        </Button>
        <Button
          variant="danger"
          onClick={onConfirm}
          isLoading={isLoading}
          loadingText={loadingText}
        >
          Yes
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
