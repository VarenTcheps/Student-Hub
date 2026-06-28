import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Platform,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';

type CardPadding = 'sm' | 'md' | 'lg';
type CardVariant = 'elevated' | 'outlined' | 'glass';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  padding?: CardPadding;
  variant?: CardVariant;
}

const getPaddingValue = (padding: CardPadding): number => {
  switch (padding) {
    case 'sm':
      return Layout.padding.sm;
    case 'md':
      return Layout.padding.md;
    case 'lg':
      return Layout.padding.lg;
  }
};

const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  padding = 'md',
  variant = 'elevated',
}) => {
  const { colors } = useTheme();
  const paddingValue = getPaddingValue(padding);

  const cardStyle: ViewStyle = {
    borderRadius: Layout.cardBorderRadius,
    padding: paddingValue,
  };

  switch (variant) {
    case 'elevated':
      cardStyle.backgroundColor = colors.card;
      cardStyle.shadowColor = '#000';
      cardStyle.shadowOffset = { width: 0, height: 2 };
      cardStyle.shadowOpacity = 0.08;
      cardStyle.shadowRadius = 12;
      cardStyle.elevation = 4;
      break;
    case 'outlined':
      cardStyle.backgroundColor = colors.card;
      cardStyle.borderWidth = 1;
      cardStyle.borderColor = colors.border;
      break;
    case 'glass':
      cardStyle.backgroundColor = colors.glass;
      cardStyle.borderWidth = 1;
      cardStyle.borderColor = colors.border;
      if (Platform.OS === 'ios') {
        cardStyle.shadowColor = '#000';
        cardStyle.shadowOffset = { width: 0, height: 2 };
        cardStyle.shadowOpacity = 0.06;
        cardStyle.shadowRadius = 8;
      }
      break;
  }

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        style={[cardStyle, style]}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[cardStyle, style]}>{children}</View>;
};

export default React.memo(Card);
