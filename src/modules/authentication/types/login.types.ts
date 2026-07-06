export interface LoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginFormErrors {
  email?: string;
  password?: string;
}

export interface LoginSubmitPayload extends LoginFormValues {
  submittedAt: string;
}
