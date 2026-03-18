import React from 'react';
import { Text, TextInput, View } from 'react-native';
import type { KeyboardTypeOptions } from 'react-native';

interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: KeyboardTypeOptions;
  maxLength?: number;
  className?: string;
  error?: string;
}

export default function Input({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  maxLength,
  className = '',
  error,
}: InputProps) {
  return (
    <View className={`w-full ${className}`}>
      {label ? (
        <Text className="text-zinc-300 text-sm font-medium mb-1.5 ml-1">
          {label}
        </Text>
      ) : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#71717A"
        keyboardType={keyboardType}
        maxLength={maxLength}
        className={`bg-zinc-800 text-white text-base px-4 py-3 rounded-xl border ${
          error ? 'border-red-500' : 'border-zinc-700'
        }`}
      />
      {error ? (
        <Text className="text-red-500 text-xs mt-1 ml-1">{error}</Text>
      ) : null}
    </View>
  );
}
