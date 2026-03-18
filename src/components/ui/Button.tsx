import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

const variantClasses: Record<string, { container: string; text: string }> = {
  primary: {
    container: 'bg-primary-600',
    text: 'text-white font-semibold',
  },
  secondary: {
    container: 'bg-transparent border border-primary-500',
    text: 'text-primary-500 font-semibold',
  },
  ghost: {
    container: 'bg-transparent',
    text: 'text-zinc-400',
  },
};

const sizeClasses: Record<string, { container: string; text: string }> = {
  sm: {
    container: 'px-3 py-2 rounded-lg',
    text: 'text-sm',
  },
  md: {
    container: 'px-5 py-3 rounded-xl',
    text: 'text-base',
  },
  lg: {
    container: 'px-7 py-4 rounded-2xl',
    text: 'text-lg',
  },
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
}: ButtonProps) {
  const v = variantClasses[variant];
  const s = sizeClasses[size];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      className={`flex-row items-center justify-center ${v.container} ${s.container} ${
        isDisabled ? 'opacity-50' : 'active:opacity-80'
      } ${className}`}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#FFFFFF' : '#3B82F6'}
          className="mr-2"
        />
      ) : null}
      <Text className={`${v.text} ${s.text}`}>{title}</Text>
    </Pressable>
  );
}
