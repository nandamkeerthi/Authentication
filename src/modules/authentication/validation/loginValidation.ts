import type { LoginFormErrors, LoginFormValues } from '../types/login.types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const createInitialLoginFormValues = (): LoginFormValues => ({
  email: '',
  password: '',
  rememberMe: false,
});

export const validateLoginForm = (
  values: LoginFormValues,
): LoginFormErrors => {
  const errors: LoginFormErrors = {};

  const trimmedEmail = values.email.trim();

  if (!trimmedEmail) {
    errors.email = 'Email is required';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address';
  }

  if (!values.password) {
    errors.password = 'Password is required';
  }

  return errors;
};

export const hasLoginFormErrors = (errors: LoginFormErrors): boolean =>
  Object.keys(errors).length > 0;
