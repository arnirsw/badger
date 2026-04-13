import type { User } from '../entities/User';

export interface IAuthService {
  signIn(email: string, password: string): Promise<User>;
  signUp(email: string, password: string): Promise<void>;
}

