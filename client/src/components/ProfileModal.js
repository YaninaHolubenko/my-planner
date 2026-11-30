import ChangeEmailForm from './ChangeEmailForm';
import ChangePasswordForm from './ChangePasswordForm';
import DeleteAccountSection from './DeleteAccountSection';
import Modal from './ui/Modal';
import './ProfileModal.css';

const ProfileModal = ({ userEmail, onEmailChange, onAccountDelete, onClose }) => (
  <Modal title="Profile settings" onClose={onClose}>
    <ChangeEmailForm userEmail={userEmail} onEmailChange={onEmailChange} />
    <ChangePasswordForm />
    <DeleteAccountSection onAccountDelete={onAccountDelete} />
  </Modal>
);

export default ProfileModal;
