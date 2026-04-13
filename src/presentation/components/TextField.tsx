import React from 'react';
import { Text, TextInput, View } from 'react-native';

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  autoCapitalize = 'none',
  keyboardType,
  textContentType,
  error,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  keyboardType?: 'default' | 'email-address';
  textContentType?: 'emailAddress' | 'password' | 'none';
  error?: string;
}) {
  return (
    <View className="w-full">
      <Text className="text-zinc-200 text-sm mb-2">{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#71717a"
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        textContentType={textContentType}
        className={[
          'w-full h-12 rounded-xl px-4 text-white bg-zinc-900/70 border',
          error ? 'border-red-400' : 'border-white/10',
        ].join(' ')}
      />
      {error ? <Text className="text-red-300 text-xs mt-2">{error}</Text> : null}
    </View>
  );
}

