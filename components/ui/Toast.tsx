import React, { useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  message: string;
  type?: ToastType;
  visible: boolean;
  onHide: () => void;
  duration?: number;
}

const getToastConfig = (
  type: ToastType,
  colors: ReturnType<typeof useTheme>['colors']
) => {
  switch (type) {
    case 'success':
      return {
        icon: 'checkmark-circle' as const,
        color: colors.success,
        bg: colors.secondaryLight,
      };
    case 'error':
      return {
        icon: 'alert-circle' as const,
        color: colors.error,
        bg: colors.errorLight,
      };
    case 'warning':
      return {
        icon: 'warning' as const,
        color: colors.warning || '#F59E0B',
        bg: colors.warningLight || '#FEF3C7',
      };
    case 'info':
      return {
        icon: 'information-circle' as const,
        color: colors.primary,
        bg: colors.primaryLight,
      };
  }
};

const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  visible,
  onHide,
  duration = 3000,
}) => {
  const { colors } = useTheme();
  const slideAnim = useRef(new Animated.Value(-100)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const config = getToastConfig(type, colors);

  const hide = useCallback(() => {
    Animated.timing(slideAnim, {
      toValue: -100,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      onHide();
    });
  }, [slideAnim, onHide]);

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(hide, duration);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [visible, duration, slideAnim, hide]);

  if (!visible) return null;

  const toastStyle: ViewStyle = {
    backgroundColor: config.bg,
    borderLeftWidth: 4,
    borderLeftColor: config.color,
  };

  return (
    <Animated.View
      style={[
        styles.container,
        toastStyle,
        { transform: [{ translateY: slideAnim }] },
      ]}
    >
      <Ionicons name={config.icon} size={22} color={config.color} />
      <Text style={[styles.message, { color: colors.text }]} numberOfLines={2}>
        {message}
      </Text>
      <TouchableOpacity onPress={hide} style={styles.closeButton}>
        <Ionicons name="close" size={18} color={colors.textTertiary} />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: Layout.padding.md,
    right: Layout.padding.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.padding.md,
    paddingHorizontal: Layout.padding.md,
    borderRadius: Layout.buttonBorderRadius,
    zIndex: 9999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 8,
  },
  message: {
    flex: 1,
    fontSize: Layout.fontSize.sm,
    fontWeight: '500',
    marginLeft: Layout.spacing.sm,
  },
  closeButton: {
    padding: 4,
    marginLeft: Layout.spacing.sm,
  },
});

export default React.memo(Toast);
