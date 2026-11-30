import { useState } from 'react';
import Alert from './ui/Alert';
import Button from './ui/Button';
import FormInput from './ui/FormInput';
import useForm from '../hooks/useForm';
import { updateProfile } from '../api';
import { checkPasswordForm, PASSWORD_HINT } from '../utils/validation';

const ChangePasswordForm = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const { form, fieldErrors, handleChange, validateForm, resetForm } = useForm({
    currentPassword: '',
    newPassword: '',
    newPasswordConfirm: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const isValid = validateForm(checkPasswordForm);

    if (!isValid) {
      return;
    }

    setIsSaving(true);

    try {
      await updateProfile({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
        newPasswordConfirm: form.newPasswordConfirm,
      });
      resetForm();
      setSuccessMessage('Your password has been changed.');
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="profile-section">
      <h2 className="profile-section-title">Change password</h2>
      <p className="profile-section-text">Use a password you do not use on other sites.</p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        {errorMessage && <Alert onClose={() => setErrorMessage('')}>{errorMessage}</Alert>}

        {successMessage && (
          <Alert variant="success" onClose={() => setSuccessMessage('')}>
            {successMessage}
          </Alert>
        )}

        <FormInput
          label="Current password"
          name="currentPassword"
          id="password-current-password"
          type="password"
          autoComplete="current-password"
          value={form.currentPassword}
          onChange={handleChange}
          error={fieldErrors.currentPassword}
        />

        <FormInput
          label="New password"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          helperText={PASSWORD_HINT}
          value={form.newPassword}
          onChange={handleChange}
          error={fieldErrors.newPassword}
        />

        <FormInput
          label="Confirm new password"
          name="newPasswordConfirm"
          type="password"
          autoComplete="new-password"
          value={form.newPasswordConfirm}
          onChange={handleChange}
          error={fieldErrors.newPasswordConfirm}
        />

        <Button type="submit" isLoading={isSaving} loadingText="Saving…">
          Change password
        </Button>
      </form>
    </section>
  );
};

export default ChangePasswordForm;
