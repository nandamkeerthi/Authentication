import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Link,
  Stack,
  TextField,
} from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import { AUTH_ROUTES } from '../constants/authConstants';
import { mockLogin } from '../services/mockLogin';
import type { LoginFormValues } from '../types/login.types';
import {
  createInitialLoginFormValues,
  hasLoginFormErrors,
  validateLoginForm,
} from '../validation/loginValidation';
import { PasswordField } from './PasswordField';

export function LoginForm() {
  const [values, setValues] = useState<LoginFormValues>(
    createInitialLoginFormValues,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (touched[name]) {
      const nextErrors = validateLoginForm({
        ...values,
        [name]: type === 'checkbox' ? checked : value,
      });
      setErrors(nextErrors as Record<string, string>);
    }
  };

  const handleBlur = (fieldName: keyof LoginFormValues) => {
    setTouched((previous) => ({ ...previous, [fieldName]: true }));
    const nextErrors = validateLoginForm(values);
    setErrors(nextErrors as Record<string, string>);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateLoginForm(values);
    setErrors(nextErrors as Record<string, string>);
    setTouched({ email: true, password: true });

    if (hasLoginFormErrors(nextErrors)) {
      return;
    }

    setIsSubmitting(true);

    try {
      await mockLogin({
        email: values.email.trim(),
        password: values.password,
        rememberMe: values.rememberMe,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit}>
      <Stack spacing={2.5}>
        <TextField
          id="email"
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          onBlur={() => handleBlur('email')}
          error={Boolean(touched.email && errors.email)}
          helperText={touched.email ? errors.email : ''}
          disabled={isSubmitting}
        />

        <PasswordField
          id="password"
          name="password"
          label="Password"
          value={values.password}
          onChange={handleChange}
          onBlur={() => handleBlur('password')}
          error={touched.password ? errors.password : undefined}
          disabled={isSubmitting}
        />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
          spacing={1}
        >
          <FormControlLabel
            control={
              <Checkbox
                name="rememberMe"
                checked={values.rememberMe}
                onChange={handleChange}
                disabled={isSubmitting}
                color="primary"
              />
            }
            label="Remember Me"
          />

          <Link
            component={RouterLink}
            to={AUTH_ROUTES.FORGOT_PASSWORD}
            variant="body2"
            underline="hover"
          >
            Forgot Password?
          </Link>
        </Stack>

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={isSubmitting}
          startIcon={
            isSubmitting ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <LoginIcon />
            )
          }
        >
          {isSubmitting ? 'Signing in...' : 'Login'}
        </Button>

        <Alert severity="info" sx={{ alignItems: 'center' }}>
          Mock authentication only. Credentials are validated locally and logged
          to the console.
        </Alert>

        <Box textAlign="center">
          <TypographyWithRegisterLink />
        </Box>
      </Stack>
    </Box>
  );
}

function TypographyWithRegisterLink() {
  return (
    <Box component="span" sx={{ typography: 'body2', color: 'text.secondary' }}>
      Don&apos;t have an account?{' '}
      <Link
        component={RouterLink}
        to={AUTH_ROUTES.REGISTER}
        underline="hover"
        fontWeight={600}
      >
        Register
      </Link>
    </Box>
  );
}
