import { useState } from 'react';
import Alert from './ui/Alert';
import Button from './ui/Button';
import FormInput from './ui/FormInput';
import useForm from '../hooks/useForm';
import { updateProfile } from '../api';
import { checkEmailForm } from '../utils/validation';

const ChangeEmailForm = ({ userEmail, onEmailChange }) => {
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const { form, fieldErrors, handleChange, validateForm, resetForm } = useForm({
    newEmail: '',
    currentPassword: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const isValid = validateForm((values) => checkEmailForm(values, userEmail));

    if (!isValid) {
      return;
    }

    setIsSaving(true);

    try {
      const user = await updateProfile({
        newEmail: form.newEmail.trim(),
        currentPassword: form.currentPassword,
      });
      onEmailChange(user.email);
      resetForm();
      setSuccessMessage('Your email has been changed.');
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="profile-section">
      <h2 className="profile-section-title">Change email</h2>
      <p className="profile-section-text">
        Your email now: <strong>{userEmail}</strong>
      </p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        {errorMessage && <Alert onClose={() => setErrorMessage('')}>{errorMessage}</Alert>}

        {successMessage && (
          <Alert variant="success" onClose={() => setSuccessMessage('')}>
            {successMessage}
          </Alert>
        )}

        <FormInput
          label="New email"
          name="newEmail"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.newEmail}
          onChange={handleChange}
          error={fieldErrors.newEmail}
        />

        <FormInput
          label="Current password"
          name="currentPassword"
          id="email-current-password"
          type="password"
          autoComplete="current-password"
          value={form.currentPassword}
          onChange={handleChange}
          error={fieldErrors.currentPassword}
        />

        <Button type="submit" isLoading={isSaving} loadingText="Saving…">
          Change email
        </Button>
      </form>
    </section>
  );
};

export default ChangeEmailForm;
