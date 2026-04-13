import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

export function PrimaryButton({
  label,
  onPress,
  disabled,
  loading,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}) {
  const isDisabled = Boolean(disabled || loading);

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      className={[
        'h-12 w-full rounded-xl items-center justify-center',
        isDisabled ? 'bg-zinc-700' : 'bg-white',
      ].join(' ')}
    >
      <View className="flex-row items-center gap-2">
        {loading ? <ActivityIndicator color="#000" /> : null}
        <Text className={['text-base font-semibold', isDisabled ? 'text-zinc-300' : 'text-black'].join(' ')}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

