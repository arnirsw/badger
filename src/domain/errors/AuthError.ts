export type AuthErrorCode = 'invalid_credentials' | 'network' | 'unknown';

export class AuthError extends Error {
  public readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode, message?: string) {
    super(message);
    this.code = code;
    this.name = 'AuthError';
  }
}

