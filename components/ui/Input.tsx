import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextStyle,
  AccessibilityProps,
  KeyboardTypeOptions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';

interface InputProps extends AccessibilityProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  icon?: keyof typeof Ionicons.glyphMap;
  error?: string;
  secureTextEntry?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  style?: ViewStyle;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  icon,
  error,
  secureTextEntry = false,
  multiline = false,
  numberOfLines = 1,
  style,
  keyboardType,
  autoCapitalize,
  accessibilityLabel,
}) => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = useCallback(() => setIsFocused(true), []);
  const handleBlur = useCallback(() => setIsFocused(false), []);

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: multiline ? 'flex-start' : 'center',
    backgroundColor: colors.surfaceSecondary,
    borderRadius: Layout.inputBorderRadius,
    borderWidth: 1.5,
    borderColor: error
      ? colors.error
      : isFocused
      ? colors.primary
      : colors.border,
    paddingHorizontal: Layout.padding.md,
    paddingVertical: multiline ? Layout.padding.md : 0,
    minHeight: multiline ? undefined : 48,
  };

  const inputStyle: TextStyle = {
    flex: 1,
    fontSize: Layout.fontSize.md,
    color: colors.text,
    paddingVertical: multiline ? 0 : 12,
    minHeight: multiline ? numberOfLines * 22 : undefined,
    textAlignVertical: multiline ? 'top' : 'center',
  };

  return (
    <View style={[styles.wrapper, style]}>
      {label && (
        <Text
          style={[
            styles.label,
            {
              color: error
                ? colors.error
                : isFocused
                ? colors.primary
                : colors.textSecondary,
            },
          ]}
        >
          {label}
        </Text>
      )}
      <View style={containerStyle}>
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={error ? colors.error : isFocused ? colors.primary : colors.textTertiary}
            style={{ marginRight: 10 }}
          />
        )}
        <TextInput
          style={inputStyle}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={secureTextEntry}
          multiline={multiline}
          numberOfLines={numberOfLines}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          accessibilityLabel={accessibilityLabel || label || placeholder}
        />
      </View>
      {error && (
        <Text style={[styles.errorText, { color: colors.error }]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: Layout.spacing.md,
  },
  label: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
    marginBottom: Layout.spacing.xs,
    marginLeft: 2,
  },
  errorText: {
    fontSize: Layout.fontSize.xs,
    marginTop: Layout.spacing.xs,
    marginLeft: 2,
  },
});

export default React.memo(Input);
