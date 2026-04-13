import React, { createContext, useContext, useMemo } from 'react';

import type { IAuthService } from '../../domain/services/IAuthService';
import { SupabaseAuthService } from '../../infrastructure/auth/SupabaseAuthService';
import { supabaseClient } from '../../infrastructure/supabase/supabaseClient';

const AuthServiceContext = createContext<IAuthService | null>(null);

export function AuthServiceProvider({ children }: { children: React.ReactNode }) {
  const authService = useMemo(() => new SupabaseAuthService(supabaseClient), []);

  return <AuthServiceContext.Provider value={authService}>{children}</AuthServiceContext.Provider>;
}

export function useAuthService(): IAuthService {
  const svc = useContext(AuthServiceContext);
  if (!svc) {
    throw new Error('AuthServiceProvider is missing in the component tree.');
  }
  return svc;
}

