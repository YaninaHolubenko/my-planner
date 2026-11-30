import { checkLoginForm } from './validation';

describe('checkLoginForm', () => {
  it('accepts a normal email', () => {
    const errors = checkLoginForm({ email: ' anna.smith@gmail.com ', password: 'secret' });

    expect(errors).toEqual({});
  });

  it('does not accept emails with wrong dots', () => {
    const wrongEmails = [
      'anna..smith@gmail.com',
      '.anna@gmail.com',
      'anna@gmail..com',
      'anna@gmail.com.',
    ];

    wrongEmails.forEach((email) => {
      const errors = checkLoginForm({ email, password: 'secret' });

      expect(errors.email).toBe('Please enter a valid email');
    });
  });
});
