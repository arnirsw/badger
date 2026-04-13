import React from 'react';
import { StatusBar } from 'expo-status-bar';

import { AuthServiceProvider } from './providers/AuthServiceProvider';
import { SignInScreen } from './screens/SignInScreen';

export function MainApp() {
  return (
    <AuthServiceProvider>
      <SignInScreen />
      <StatusBar style="light" />
    </AuthServiceProvider>
  );
}

