import type { Meta } from '@storybook/react-native';
import React from 'react';

import type { IAuthService } from '../../domain/services/IAuthService';
import type { User } from '../../domain/entities/User';
import { AuthServiceProvider } from '../providers/AuthServiceProvider';
import { SignInScreen } from './SignInScreen';

class MockAuthService implements IAuthService {
  async signIn(): Promise<User> {
    return { id: 'storybook', email: 'storybook@example.com' };
  }

  async signUp(): Promise<void> {
    return;
  }
}

const meta = {
  title: 'presentation/SignInScreen',
  component: SignInScreen,
  decorators: [
    (Story) => (
      <AuthServiceProvider authService={new MockAuthService()}>
        <Story />
      </AuthServiceProvider>
    ),
  ],
} satisfies Meta<typeof SignInScreen>;

export default meta;

export const Default = () => <SignInScreen />;

export const Loading = () => <SignInScreen storybookState={{ isSubmitting: true }} />;

