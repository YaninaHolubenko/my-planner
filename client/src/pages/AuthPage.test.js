import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import AuthPage from './AuthPage';
import { logIn, signUp } from '../api';

jest.mock('../api');

const renderAuthPage = (props = {}) =>
  render(<AuthPage message="" onMessageClose={() => {}} onLogin={() => {}} {...props} />);

describe('AuthPage', () => {
  it('shows field errors and does not call the server when the form is empty', () => {
    renderAuthPage();

    fireEvent.click(screen.getByRole('button', { name: 'Log in' }));

    expect(screen.getByText('Please enter a valid email')).toBeInTheDocument();
    expect(screen.getByText('Please enter your password')).toBeInTheDocument();
    expect(logIn).not.toHaveBeenCalled();
  });

  it('checks the email format before logging in', () => {
    renderAuthPage();

    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'anything' } });
    fireEvent.click(screen.getByRole('button', { name: 'Log in' }));

    expect(screen.getByText('Please enter a valid email')).toBeInTheDocument();
    expect(logIn).not.toHaveBeenCalled();
  });

  it('logs in the user with correct data', async () => {
    logIn.mockResolvedValue({ email: 'anna@example.com' });
    const handleLogin = jest.fn();
    renderAuthPage({ onLogin: handleLogin });

    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'anna@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'Secret123!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Log in' }));

    await waitFor(() => {
      expect(handleLogin).toHaveBeenCalledWith('anna@example.com');
    });
  });

  it('shows the server error message', async () => {
    logIn.mockRejectedValue(new Error('Wrong email or password.'));
    renderAuthPage();

    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'anna@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'Wrong123!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Log in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Wrong email or password.');
  });

  it('checks the password rules in sign up mode', () => {
    renderAuthPage();

    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'anna@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password' } });
    fireEvent.change(screen.getByLabelText('Confirm password'), {
      target: { value: 'password' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

    expect(
      screen.getByText(
        'Password must have a lowercase letter, an uppercase letter, a digit and one of !@#$%^&*_',
      ),
    ).toBeInTheDocument();
    expect(signUp).not.toHaveBeenCalled();
  });

  it('shows a message from the app', () => {
    renderAuthPage({ message: 'Your account has been deleted.' });

    expect(screen.getByRole('status')).toHaveTextContent('Your account has been deleted.');
  });
});
