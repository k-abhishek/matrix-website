const rawAppUrl = (import.meta.env.VITE_APP_URL as string | undefined) || 'http://localhost:5173';
const baseUrl = rawAppUrl.replace(/\/+$/, '');

const loginPath = (import.meta.env.VITE_LOGIN_PATH as string | undefined) || '/login';
const signupPath = (import.meta.env.VITE_SIGNUP_PATH as string | undefined) || '/login';

export const APP_LINKS = {
  baseUrl,
  login: `${baseUrl}${loginPath.startsWith('/') ? loginPath : `/${loginPath}`}`,
  signup: `${baseUrl}${signupPath.startsWith('/') ? signupPath : `/${signupPath}`}`,
} as const;
