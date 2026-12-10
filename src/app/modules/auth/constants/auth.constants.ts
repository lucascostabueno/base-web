export const AUTH_CONSTANTS = {
  API: {
    PREFIX: '/api/',
    BASE_URL: '/api/v1/auth',
    LOGIN: '/api/v1/auth/login',
    REFRESH: '/api/v1/auth/refresh',
    LOGOUT: '/api/v1/auth/logout',
  },
  STORAGE_KEYS: {
    REFRESH_TOKEN: 'base_web_refresh_token',
  },
  ROUTES: {
    LOGIN: '/auth/login',
    HOME: '/dashboard',
  },
  VALIDATION: {
    USERNAME_MAX_LENGTH: 255,
    PASSWORD_MAX_LENGTH: 128,
  },
  TOKEN_EXPIRY_BUFFER_MS: 30_000,
  MESSAGES: {
    INVALID_CREDENTIALS: 'Usuário ou senha inválidos.',
    GENERIC_ERROR: 'Não foi possível realizar o login. Tente novamente.',
  },
} as const;
