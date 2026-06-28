import React, { useCallback, useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  Animated,
  ViewStyle,
  TextStyle,
  AccessibilityProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends AccessibilityProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  accessibilityLabel,
  accessibilityRole,
}) => {
  const { colors } = useTheme();
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.timing(opacity, {
      toValue: 0.7,
      duration: 100,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  const handlePressOut = useCallback(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  const getButtonStyle = (): ViewStyle => {
    const base: ViewStyle = {
      borderRadius: Layout.buttonBorderRadius,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 44,
    };

    switch (size) {
      case 'sm':
        base.paddingVertical = 8;
        base.paddingHorizontal = 14;
        break;
      case 'md':
        base.paddingVertical = 12;
        base.paddingHorizontal = 20;
        break;
      case 'lg':
        base.paddingVertical = 16;
        base.paddingHorizontal = 28;
        break;
    }

    if (fullWidth) {
      base.width = '100%';
    }

    switch (variant) {
      case 'primary':
        base.backgroundColor = colors.primary;
        break;
      case 'secondary':
        base.backgroundColor = colors.secondary;
        break;
      case 'outline':
        base.backgroundColor = 'transparent';
        base.borderWidth = 1.5;
        base.borderColor = colors.primary;
        break;
      case 'ghost':
        base.backgroundColor = 'transparent';
        break;
      case 'danger':
        base.backgroundColor = colors.error;
        break;
    }

    if (disabled) {
      base.opacity = 0.5;
    }

    return base;
  };

  const getTextStyle = (): TextStyle => {
    const base: TextStyle = {
      fontWeight: '600',
      textAlign: 'center',
    };

    switch (size) {
      case 'sm':
        base.fontSize = Layout.fontSize.sm;
        break;
      case 'md':
        base.fontSize = Layout.fontSize.md;
        break;
      case 'lg':
        base.fontSize = Layout.fontSize.lg;
        break;
    }

    if (variant === 'primary' || variant === 'secondary' || variant === 'danger') {
      base.color = '#FFFFFF';
    } else if (variant === 'outline') {
      base.color = colors.primary;
    } else if (variant === 'ghost') {
      base.color = colors.primary;
    }

    return base;
  };

  const getIconColor = (): string => {
    if (variant === 'primary' || variant === 'secondary' || variant === 'danger') {
      return '#FFFFFF';
    }
    return colors.primary;
  };

  const getIconSize = (): number => {
    switch (size) {
      case 'sm':
        return 16;
      case 'md':
        return 20;
      case 'lg':
        return 24;
    }
  };

  return (
    <Animated.View style={[{ opacity }, style]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        activeOpacity={1}
        accessibilityLabel={accessibilityLabel || title}
        accessibilityRole={accessibilityRole || 'button'}
        style={getButtonStyle()}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={variant === 'outline' || variant === 'ghost' ? colors.primary : '#FFFFFF'}
          />
        ) : (
          <>
            {icon && (
              <Ionicons
                name={icon}
                size={getIconSize()}
                color={getIconColor()}
                style={{ marginRight: 8 }}
              />
            )}
            <Text style={getTextStyle()}>{title}</Text>
          </>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

export default React.memo(Button);
