import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
}

const getVariantColors = (variant: BadgeVariant, colors: ReturnType<typeof useTheme>['colors']) => {
  switch (variant) {
    case 'primary':
      return { bg: colors.primaryLight, text: colors.primary };
    case 'success':
      return { bg: colors.secondaryLight, text: colors.secondary };
    case 'warning':
      return { bg: colors.warningLight || '#FEF3C7', text: colors.warning || '#F59E0B' };
    case 'error':
      return { bg: colors.errorLight, text: colors.error };
    default:
      return { bg: colors.surfaceSecondary, text: colors.textSecondary };
  }
};

const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'default',
  size = 'md',
  icon,
  style,
}) => {
  const { colors } = useTheme();
  const variantColors = getVariantColors(variant, colors);

  const isSm = size === 'sm';
  const iconSize = isSm ? 12 : 14;
  const fontSize = isSm ? Layout.fontSize.xs : Layout.fontSize.sm;

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: variantColors.bg,
    borderRadius: 999,
    paddingVertical: isSm ? 3 : 5,
    paddingHorizontal: isSm ? 8 : 10,
    alignSelf: 'flex-start',
  };

  return (
    <View style={[containerStyle, style]}>
      {icon && (
        <Ionicons
          name={icon}
          size={iconSize}
          color={variantColors.text}
          style={{ marginRight: 4 }}
        />
      )}
      <Text
        style={{
          fontSize,
          fontWeight: '600',
          color: variantColors.text,
        }}
      >
        {label}
      </Text>
    </View>
  );
};

export default React.memo(Badge);
