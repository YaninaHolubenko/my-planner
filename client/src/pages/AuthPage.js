import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import FormInput from '../components/ui/FormInput';
import useForm from '../hooks/useForm';
import { logIn, signUp } from '../api';
import { checkLoginForm, checkSignupForm, PASSWORD_HINT } from '../utils/validation';
import './AuthPage.css';

const EMPTY_FORM = { email: '', password: '', passwordConfirm: '' };

const AuthPage = ({ message, onMessageClose, onLogin }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { form, fieldErrors, handleChange, validateForm, resetForm } = useForm(EMPTY_FORM);

  const switchMode = () => {
    setIsLoginMode(!isLoginMode);
    setErrorMessage('');
    onMessageClose();
    resetForm();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    onMessageClose();

    const isValid = validateForm(isLoginMode ? checkLoginForm : checkSignupForm);

    if (!isValid) {
      return;
    }

    setIsLoading(true);

    try {
      const email = form.email.trim();
      const user = isLoginMode
        ? await logIn(email, form.password)
        : await signUp(email, form.password);
      onLogin(user.email);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="auth">
      <span className="auth-circle auth-circle-blue" aria-hidden="true" />
      <span className="auth-circle auth-circle-pink" aria-hidden="true" />
      <span className="auth-circle auth-circle-yellow" aria-hidden="true" />
      <span className="auth-circle auth-circle-green" aria-hidden="true" />
      <span className="auth-circle auth-circle-lavender" aria-hidden="true" />

      <motion.div
        className="auth-content"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="auth-brand">
          <span className="auth-logo">
            <Check size={16} strokeWidth={3} />
          </span>
          My Planner
        </p>

        <div className="card auth-card">
          <h1 className="auth-title">{isLoginMode ? 'Welcome back' : 'Create an account'}</h1>
          <p className="auth-subtitle">
            {isLoginMode ? 'Log in to see your tasks.' : 'Sign up to start planning your tasks.'}
          </p>

          {message && (
            <Alert variant="info" onClose={onMessageClose}>
              {message}
            </Alert>
          )}

          {errorMessage && <Alert onClose={() => setErrorMessage('')}>{errorMessage}</Alert>}

          <form className="form" onSubmit={handleSubmit} noValidate>
            <FormInput
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              error={fieldErrors.email}
            />

            <FormInput
              label="Password"
              name="password"
              type="password"
              placeholder={isLoginMode ? 'Enter your password' : 'Create a password'}
              autoComplete={isLoginMode ? 'current-password' : 'new-password'}
              helperText={isLoginMode ? '' : PASSWORD_HINT}
              value={form.password}
              onChange={handleChange}
              error={fieldErrors.password}
            />

            {!isLoginMode && (
              <FormInput
                label="Confirm password"
                name="passwordConfirm"
                type="password"
                placeholder="Repeat your password"
                autoComplete="new-password"
                value={form.passwordConfirm}
                onChange={handleChange}
                error={fieldErrors.passwordConfirm}
              />
            )}

            <Button
              type="submit"
              fullWidth
              isLoading={isLoading}
              loadingText={isLoginMode ? 'Logging in…' : 'Creating account…'}
            >
              {isLoginMode ? 'Log in' : 'Sign up'}
            </Button>
          </form>

          <p className="auth-switch">
            {isLoginMode ? "Don't have an account?" : 'Already have an account?'}
            <Button variant="link" onClick={switchMode} disabled={isLoading}>
              {isLoginMode ? 'Sign up' : 'Log in'}
            </Button>
          </p>
        </div>
      </motion.div>
    </main>
  );
};

export default AuthPage;
