import { useState } from 'react';
import Alert from './ui/Alert';
import Button from './ui/Button';
import { deleteAccount } from '../api';

const DeleteAccountSection = ({ onAccountDelete }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setErrorMessage('');
    setIsDeleting(true);

    try {
      await deleteAccount();
      onAccountDelete();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="profile-section">
      <h2 className="profile-section-title profile-section-danger">Delete account</h2>
      <p className="profile-section-text">
        This will delete your account and all your tasks forever.
      </p>

      {errorMessage && <Alert onClose={() => setErrorMessage('')}>{errorMessage}</Alert>}

      {isConfirming ? (
        <div className="delete-account-confirm">
          <p className="delete-account-question">Are you sure? This cannot be undone.</p>
          <div className="button-row">
            <Button onClick={() => setIsConfirming(false)} disabled={isDeleting} autoFocus>
              No
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              isLoading={isDeleting}
              loadingText="Deleting…"
            >
              Yes
            </Button>
          </div>
        </div>
      ) : (
        <Button variant="danger" onClick={() => setIsConfirming(true)}>
          Delete my account
        </Button>
      )}
    </section>
  );
};

export default DeleteAccountSection;
