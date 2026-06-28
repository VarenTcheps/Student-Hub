import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';

type SkeletonVariant = 'card' | 'list' | 'detail' | 'text';

interface LoadingSkeletonProps {
  variant?: SkeletonVariant;
  count?: number;
  style?: ViewStyle;
}

const SkeletonBlock: React.FC<{
  width: number | string;
  height: number;
  borderRadius?: number;
  colors: { base: string; highlight: string };
}> = ({ width, height, borderRadius = 6, colors }) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: 1200, easing: Easing.linear }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(progress.value, [0, 0.5, 1], [0.3, 0.6, 0.3]);
    return { opacity };
  });

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: colors.base,
        },
        animatedStyle,
      ]}
    />
  );
};

const CardSkeleton: React.FC<{ colors: { base: string; highlight: string } }> = ({ colors }) => (
  <View style={[skeletonStyles.card, { backgroundColor: colors.base, borderRadius: Layout.cardBorderRadius }]}>
    <View style={skeletonStyles.cardHeader}>
      <SkeletonBlock width={44} height={44} borderRadius={22} colors={colors} />
      <View style={skeletonStyles.cardHeaderText}>
        <SkeletonBlock width="70%" height={14} colors={colors} />
        <SkeletonBlock width="40%" height={12} colors={colors} />
      </View>
    </View>
    <SkeletonBlock width="100%" height={12} colors={colors} />
    <SkeletonBlock width="60%" height={12} colors={colors} />
  </View>
);

const ListSkeleton: React.FC<{ colors: { base: string; highlight: string } }> = ({ colors }) => (
  <View style={skeletonStyles.listItem}>
    <SkeletonBlock width={44} height={44} borderRadius={22} colors={colors} />
    <View style={skeletonStyles.listText}>
      <SkeletonBlock width="60%" height={14} colors={colors} />
      <SkeletonBlock width="85%" height={12} colors={colors} />
    </View>
  </View>
);

const DetailSkeleton: React.FC<{ colors: { base: string; highlight: string } }> = ({ colors }) => (
  <View>
    <SkeletonBlock width="100%" height={200} borderRadius={16} colors={colors} />
    <View style={{ padding: Layout.padding.md }}>
      <SkeletonBlock width="75%" height={22} colors={colors} />
      <SkeletonBlock width="50%" height={14} colors={colors} />
      <SkeletonBlock width="100%" height={12} colors={colors} />
      <SkeletonBlock width="100%" height={12} colors={colors} />
      <SkeletonBlock width="40%" height={12} colors={colors} />
    </View>
  </View>
);

const TextSkeleton: React.FC<{ colors: { base: string; highlight: string } }> = ({ colors }) => (
  <View style={{ paddingVertical: Layout.spacing.sm }}>
    <SkeletonBlock width="100%" height={14} colors={colors} />
    <SkeletonBlock width="100%" height={14} colors={colors} />
    <SkeletonBlock width="60%" height={14} colors={colors} />
  </View>
);

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  variant = 'text',
  count = 1,
  style,
}) => {
  const { colors } = useTheme();
  const skeletonColors = {
    base: colors.surfaceSecondary,
    highlight: colors.primaryLight,
  };

  const renderItem = (index: number) => {
    switch (variant) {
      case 'card':
        return <CardSkeleton key={index} colors={skeletonColors} />;
      case 'list':
        return <ListSkeleton key={index} colors={skeletonColors} />;
      case 'detail':
        return <DetailSkeleton key={index} colors={skeletonColors} />;
      case 'text':
        return <TextSkeleton key={index} colors={skeletonColors} />;
    }
  };

  return (
    <View style={[skeletonStyles.container, style]}>
      {Array.from({ length: count }, (_, i) => renderItem(i))}
    </View>
  );
};

const skeletonStyles = StyleSheet.create({
  container: {
    gap: Layout.spacing.md,
  },
  card: {
    padding: Layout.padding.md,
    gap: Layout.spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  cardHeaderText: {
    flex: 1,
    marginLeft: Layout.spacing.md,
    gap: 4,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.sm,
    gap: Layout.spacing.md,
  },
  listText: {
    flex: 1,
    gap: 4,
  },
});

export default React.memo(LoadingSkeleton);
