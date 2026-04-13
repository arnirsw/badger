import { StatusBar } from 'expo-status-bar';

import { AuthServiceProvider } from './src/presentation/providers/AuthServiceProvider';
import { SignInScreen } from './src/presentation/screens/SignInScreen';

export default function App() {
  return (
    <AuthServiceProvider>
      <SignInScreen />
      <StatusBar style="light" />
    </AuthServiceProvider>
  );
}
