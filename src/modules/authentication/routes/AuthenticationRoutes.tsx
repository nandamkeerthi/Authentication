import { Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AUTH_ROUTES } from '../constants/authConstants';
import { LoginPage } from '../pages/LoginPage';
import { authTheme } from '../theme/authTheme';

export function AuthenticationRoutes() {
  return (
    <ThemeProvider theme={authTheme}>
      <CssBaseline />
      <Routes>
        <Route path={AUTH_ROUTES.LOGIN} element={<LoginPage />} />
        <Route path="/" element={<Navigate to={AUTH_ROUTES.LOGIN} replace />} />
        <Route path="*" element={<Navigate to={AUTH_ROUTES.LOGIN} replace />} />
      </Routes>
    </ThemeProvider>
  );
}
