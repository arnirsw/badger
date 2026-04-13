import type { SupabaseClient } from '@supabase/supabase-js';

import type { User } from '../../domain/entities/User';
import { AuthError } from '../../domain/errors/AuthError';
import type { IAuthService } from '../../domain/services/IAuthService';

export class SupabaseAuthService implements IAuthService {
  constructor(private readonly client: SupabaseClient) {}

  async signIn(email: string, password: string): Promise<User> {
    try {
      const { data, error } = await this.client.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        const msg = error.message?.toLowerCase?.() ?? '';
        if (msg.includes('invalid login credentials')) {
          throw new AuthError('invalid_credentials');
        }
        throw new AuthError('unknown', error.message);
      }

      const supaUser = data.user;
      if (!supaUser?.id || !supaUser.email) {
        throw new AuthError('unknown', 'Invalid user payload from auth provider.');
      }

      return { id: supaUser.id, email: supaUser.email };
    } catch (e) {
      if (e instanceof AuthError) throw e;

      const message = e instanceof Error ? e.message : String(e);
      const m = message.toLowerCase();
      if (m.includes('network') || m.includes('fetch') || m.includes('internet')) {
        throw new AuthError('network');
      }

      throw new AuthError('unknown', message);
    }
  }

  async signUp(email: string, password: string): Promise<void> {
    try {
      const { error } = await this.client.auth.signUp({
        email,
        password,
      });

      if (error) {
        const msg = error.message?.toLowerCase?.() ?? '';
        if (msg.includes('already registered') || msg.includes('already exists')) {
          throw new AuthError('invalid_credentials', 'Account already exists.');
        }
        throw new AuthError('unknown', error.message);
      }
    } catch (e) {
      if (e instanceof AuthError) throw e;

      const message = e instanceof Error ? e.message : String(e);
      const m = message.toLowerCase();
      if (m.includes('network') || m.includes('fetch') || m.includes('internet')) {
        throw new AuthError('network');
      }

      throw new AuthError('unknown', message);
    }
  }
}

