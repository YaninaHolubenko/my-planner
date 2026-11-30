import isEmail from 'validator/lib/isEmail';

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*_])[A-Za-z\d!@#$%^&*_]+$/;

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 100;

export const MAX_TITLE_LENGTH = 120;

export const PASSWORD_HINT = `At least ${MIN_PASSWORD_LENGTH} characters with a lowercase letter, an uppercase letter, a digit and one of !@#$%^&*_`;

const checkEmail = (email) => {
  if (!isEmail(email.trim())) {
    return 'Please enter a valid email';
  }

  return '';
};

const checkNewPassword = (password, fieldName) => {
  if (password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH) {
    return `${fieldName} must be between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters`;
  }

  if (!PASSWORD_PATTERN.test(password)) {
    return `${fieldName} must have a lowercase letter, an uppercase letter, a digit and one of !@#$%^&*_`;
  }

  return '';
};

export const checkLoginForm = (form) => {
  const errors = {};

  const emailError = checkEmail(form.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!form.password) {
    errors.password = 'Please enter your password';
  }

  return errors;
};

export const checkSignupForm = (form) => {
  const errors = {};

  const emailError = checkEmail(form.email);
  if (emailError) {
    errors.email = emailError;
  }

  const passwordError = checkNewPassword(form.password, 'Password');
  if (passwordError) {
    errors.password = passwordError;
  }

  if (!form.passwordConfirm) {
    errors.passwordConfirm = 'Please confirm your password';
  } else if (form.password !== form.passwordConfirm) {
    errors.passwordConfirm = 'Passwords do not match';
  }

  return errors;
};

export const checkEmailForm = (form, currentEmail) => {
  const errors = {};

  const emailError = checkEmail(form.newEmail);
  if (emailError) {
    errors.newEmail = emailError;
  } else if (form.newEmail.trim().toLowerCase() === currentEmail) {
    errors.newEmail = 'This is already your email';
  }

  if (!form.currentPassword) {
    errors.currentPassword = 'Please enter your current password';
  }

  return errors;
};

export const checkPasswordForm = (form) => {
  const errors = {};

  if (!form.currentPassword) {
    errors.currentPassword = 'Please enter your current password';
  }

  const passwordError = checkNewPassword(form.newPassword, 'New password');
  if (passwordError) {
    errors.newPassword = passwordError;
  }

  if (!form.newPasswordConfirm) {
    errors.newPasswordConfirm = 'Please confirm your new password';
  } else if (form.newPassword !== form.newPasswordConfirm) {
    errors.newPasswordConfirm = 'New passwords do not match';
  }

  return errors;
};

export const checkTaskForm = (form) => {
  const errors = {};
  const title = form.title.trim();

  if (!title) {
    errors.title = 'Please enter a title';
  } else if (title.length > MAX_TITLE_LENGTH) {
    errors.title = `Title can be at most ${MAX_TITLE_LENGTH} characters`;
  }

  return errors;
};
