import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';

type RatingSize = 'sm' | 'md' | 'lg';

interface RatingProps {
  rating: number;
  size?: RatingSize;
  showValue?: boolean;
  count?: number;
  style?: ViewStyle;
}

const STAR_COLOR = '#F59E0B';

const getStarIcon = (value: number, index: number): keyof typeof Ionicons.glyphMap => {
  const starIndex = index + 1;
  if (value >= starIndex) return 'star';
  if (value >= starIndex - 0.5) return 'star-half';
  return 'star-outline';
};

const getIconSize = (size: RatingSize): number => {
  switch (size) {
    case 'sm':
      return 14;
    case 'md':
      return 18;
    case 'lg':
      return 22;
  }
};

const getFontSize = (size: RatingSize): number => {
  switch (size) {
    case 'sm':
      return Layout.fontSize.xs;
    case 'md':
      return Layout.fontSize.sm;
    case 'lg':
      return Layout.fontSize.md;
  }
};

const Rating: React.FC<RatingProps> = ({
  rating,
  size = 'md',
  showValue = true,
  count,
  style,
}) => {
  const { colors } = useTheme();
  const iconSize = getIconSize(size);
  const fontSize = getFontSize(size);

  return (
    <View style={[styles.container, style]}>
      {[0, 1, 2, 3, 4].map((index) => (
        <Ionicons
          key={index}
          name={getStarIcon(rating, index)}
          size={iconSize}
          color={STAR_COLOR}
          style={{ marginRight: 1 }}
        />
      ))}
      {showValue && (
        <Text
          style={[
            styles.value,
            {
              fontSize,
              color: colors.textSecondary,
              marginLeft: 4,
            },
          ]}
        >
          {rating.toFixed(1)}
        </Text>
      )}
      {count !== undefined && (
        <Text
          style={[
            styles.count,
            {
              fontSize: fontSize,
              color: colors.textTertiary,
            },
          ]}
        >
          ({count})
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  value: {
    fontWeight: '600',
  },
  count: {
    marginLeft: 2,
  },
});

export default React.memo(Rating);
