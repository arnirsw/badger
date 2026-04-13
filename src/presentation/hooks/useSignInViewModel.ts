import { useCallback, useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { AuthError } from '../../domain/errors/AuthError';
import { useAuthService } from '../providers/AuthServiceProvider';

const schema = z.object({
  email: z.string().trim().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export type SignInFormValues = z.infer<typeof schema>;

function toUserMessage(error: unknown): string {
  if (error instanceof AuthError) {
    if (error.code === 'invalid_credentials') return 'Incorrect email or password.';
    if (error.code === 'network') return 'Network error. Check your connection and try again.';
    return error.message || 'Something went wrong. Please try again.';
  }
  return 'Something went wrong. Please try again.';
}

export function useSignInViewModel() {
  const authService = useAuthService();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<SignInFormValues>({
    mode: 'onChange',
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const canSubmit = useMemo(
    () => form.formState.isValid && !isSubmitting,
    [form.formState.isValid, isSubmitting],
  );

  const onSubmit = useCallback(
    async (values: SignInFormValues) => {
      setSubmitError(null);
      setIsSubmitting(true);
      try {
        await authService.signIn(values.email, values.password);
      } catch (e) {
        setSubmitError(toUserMessage(e));
      } finally {
        setIsSubmitting(false);
      }
    },
    [authService],
  );

  return {
    form,
    canSubmit,
    submitError,
    isSubmitting,
    onSubmit: form.handleSubmit(onSubmit),
  };
}

