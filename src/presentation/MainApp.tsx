import React, { useCallback, useState } from 'react';
import { StatusBar } from 'expo-status-bar';

import { AuthServiceProvider } from './providers/AuthServiceProvider';
import { SignInScreen } from './screens/SignInScreen';
import { SignUpScreen } from './screens/SignUpScreen';

export function MainApp() {
  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');

  const goToSignUp = useCallback(() => setMode('signUp'), []);
  const goToLogin = useCallback(() => setMode('signIn'), []);

  return (
    <AuthServiceProvider>
      {mode === 'signIn' ? <SignInScreen onGoToSignUp={goToSignUp} /> : <SignUpScreen onGoToLogin={goToLogin} />}
      <StatusBar style="light" />
    </AuthServiceProvider>
  );
}

