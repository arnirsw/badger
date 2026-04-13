import React, { createContext, useContext, useMemo } from 'react';

import type { IAuthService } from '../../domain/services/IAuthService';

const AuthServiceContext = createContext<IAuthService | null>(null);

function createDefaultAuthService(): IAuthService {
  // Lazy-load infra to avoid requiring Supabase config in Storybook mode.
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { SupabaseAuthService } = require('../../infrastructure/auth/SupabaseAuthService');
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { supabaseClient } = require('../../infrastructure/supabase/supabaseClient');
  return new SupabaseAuthService(supabaseClient);
}

export function AuthServiceProvider({
  children,
  authService,
}: {
  children: React.ReactNode;
  authService?: IAuthService;
}) {
  const resolved = useMemo(() => authService ?? createDefaultAuthService(), [authService]);

  return <AuthServiceContext.Provider value={resolved}>{children}</AuthServiceContext.Provider>;
}

export function useAuthService(): IAuthService {
  const svc = useContext(AuthServiceContext);
  if (!svc) {
    throw new Error('AuthServiceProvider is missing in the component tree.');
  }
  return svc;
}

