import type { Meta } from '@storybook/react-native';
import React from 'react';

import type { IAuthService } from '../../domain/services/IAuthService';
import type { User } from '../../domain/entities/User';
import { AuthServiceProvider } from '../providers/AuthServiceProvider';
import { SignUpScreen } from './SignUpScreen';

class MockAuthService implements IAuthService {
  async signIn(): Promise<User> {
    return { id: 'storybook', email: 'storybook@example.com' };
  }

  async signUp(): Promise<void> {
    return;
  }
}

const meta = {
  title: 'presentation/SignUpScreen',
  component: SignUpScreen,
  decorators: [
    (Story) => (
      <AuthServiceProvider authService={new MockAuthService()}>
        <Story />
      </AuthServiceProvider>
    ),
  ],
} satisfies Meta<typeof SignUpScreen>;

export default meta;

export const Default = () => <SignUpScreen />;

export const Loading = () => <SignUpScreen storybookState={{ isSubmitting: true }} />;

