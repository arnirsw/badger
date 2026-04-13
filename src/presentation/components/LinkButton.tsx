import React from 'react';
import { Pressable, Text } from 'react-native';

export function LinkButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} className="py-2">
      <Text className="text-zinc-200 text-sm text-center underline">{label}</Text>
    </Pressable>
  );
}

