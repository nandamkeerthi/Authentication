import type { LoginFormValues } from '../types/login.types';

export const mockLogin = async (credentials: LoginFormValues): Promise<void> => {
  const payload = {
    ...credentials,
    submittedAt: new Date().toISOString(),
  };

  console.log('[Mock Login] Submitted credentials:', payload);
};
