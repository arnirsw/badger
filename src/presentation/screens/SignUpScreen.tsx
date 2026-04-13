import React from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Controller } from 'react-hook-form';

import { LinkButton } from '../components/LinkButton';
import { PrimaryButton } from '../components/PrimaryButton';
import { TextField } from '../components/TextField';
import { useSignUpViewModel } from '../hooks/useSignUpViewModel';

export function SignUpScreen(props?: {
  onGoToLogin?: () => void;
  storybookState?: { isSubmitting?: boolean };
}) {
  const { form, onSubmit, canSubmit, isSubmitting, submitError, submitSuccess } = useSignUpViewModel();

  const forcedSubmitting = props?.storybookState?.isSubmitting;
  const resolvedIsSubmitting = forcedSubmitting ?? isSubmitting;
  const resolvedCanSubmit = forcedSubmitting ? false : canSubmit;
  const resolvedOnSubmit = forcedSubmitting ? () => {} : onSubmit;

  return (
    <LinearGradient
      colors={['#0b1220', '#090a0f', '#000000']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.select({ ios: 'padding', android: undefined })}
        >
          <View className="flex-1 px-6 justify-center">
            <View className="mb-8">
              <Text className="text-white text-3xl font-semibold">Create your account</Text>
              <Text className="text-zinc-300 mt-2">Start your journey in seconds.</Text>
            </View>

            <BlurView intensity={22} tint="dark" className="rounded-2xl overflow-hidden">
              <View className="p-5 gap-4 border border-white/10 rounded-2xl bg-black/40">
                {submitError ? (
                  <View className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3">
                    <Text className="text-red-200">{submitError}</Text>
                  </View>
                ) : null}

                {submitSuccess ? (
                  <View className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3">
                    <Text className="text-emerald-200">{submitSuccess}</Text>
                  </View>
                ) : null}

                <Controller
                  control={form.control}
                  name="email"
                  render={({ field: { value, onChange }, fieldState }) => (
                    <TextField
                      label="Email"
                      value={value}
                      onChangeText={(t) => {
                        form.clearErrors('email');
                        onChange(t);
                      }}
                      placeholder="name@company.com"
                      keyboardType="email-address"
                      textContentType="emailAddress"
                      error={fieldState.error?.message}
                    />
                  )}
                />

                <Controller
                  control={form.control}
                  name="password"
                  render={({ field: { value, onChange }, fieldState }) => (
                    <TextField
                      label="Password"
                      value={value}
                      onChangeText={(t) => {
                        form.clearErrors('password');
                        onChange(t);
                      }}
                      placeholder="Create a password"
                      secureTextEntry
                      textContentType="password"
                      error={fieldState.error?.message}
                    />
                  )}
                />

                <Controller
                  control={form.control}
                  name="confirmPassword"
                  render={({ field: { value, onChange }, fieldState }) => (
                    <TextField
                      label="Confirm password"
                      value={value}
                      onChangeText={(t) => {
                        form.clearErrors('confirmPassword');
                        onChange(t);
                      }}
                      placeholder="Repeat your password"
                      secureTextEntry
                      textContentType="password"
                      error={fieldState.error?.message}
                    />
                  )}
                />

                <View className="pt-2">
                  <PrimaryButton
                    label={resolvedIsSubmitting ? 'Creating account…' : 'Create account'}
                    onPress={resolvedOnSubmit}
                    disabled={!resolvedCanSubmit}
                    loading={resolvedIsSubmitting}
                  />

                  {props?.onGoToLogin ? <LinkButton label="Go to Login" onPress={props.onGoToLogin} /> : null}

                  <Text className="text-zinc-400 text-xs mt-2 text-center">
                    By continuing, you agree to our Terms and Privacy Policy.
                  </Text>
                </View>
              </View>
            </BlurView>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

