import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Job } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';
import { formatCurrency, formatDistance, formatDate, truncate } from '../../utils/format';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - Layout.padding.lg * 2;
const IMAGE_HEIGHT = 120;

const categoryColors: Record<string, string[]> = {
  cleaning: ['#6366F1', '#8B5CF6'],
  babysitting: ['#EC4899', '#F472B6'],
  gardening: ['#10B981', '#34D399'],
  moving: ['#F59E0B', '#F97316'],
  delivery: ['#3B82F6', '#6366F1'],
  tutoring: ['#8B5CF6', '#A78BFA'],
  pet_care: ['#14B8A6', '#2DD4BF'],
  cooking: ['#EF4444', '#F87171'],
  tech_help: ['#06B6D4', '#22D3EE'],
  default: ['#64748B', '#94A3B8'],
};

function getCategoryGradient(category: string): string[] {
  return categoryColors[category] || categoryColors.default;
}

const JobCard = React.memo<{
  job: Job;
  onPress?: () => void;
  onBookmark?: () => void;
  isBookmarked?: boolean;
  style?: any;
}>(({ job, onPress, onBookmark, isBookmarked, style }) => {
  const { colors } = useTheme();

  const hasImage = job.images && job.images.length > 0;
  const gradientColors = getCategoryGradient(job.category);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.card, shadowColor: colors.shadow }, style]}
      accessibilityRole="button"
      accessibilityLabel={`${job.title}, ${formatCurrency(job.budget)}, ${job.distance ? formatDistance(job.distance) : ''}`}
    >
      <View style={styles.imageContainer}>
        {hasImage ? (
          <Image source={{ uri: job.images[0] }} style={styles.image} />
        ) : (
          <View style={[styles.image, { backgroundColor: gradientColors[0] }]} />
        )}
        <View style={[styles.categoryBadge, { backgroundColor: colors.surface }]}>
          <Text style={[styles.categoryText, { color: colors.primary }]}>
            {job.category.replace('_', ' ')}
          </Text>
        </View>
        {job.urgent && (
          <View style={styles.urgentBadge}>
            <Text style={styles.urgentText}>URGENT</Text>
          </View>
        )}
        {job.featured && (
          <View style={[styles.featuredBadge, { backgroundColor: colors.accent }]}>
            <Ionicons name="star" size={10} color="#fff" />
            <Text style={styles.featuredText}>FEATURED</Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.bookmarkButton}
          onPress={onBookmark}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityRole="button"
          accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Bookmark job'}
        >
          <Ionicons
            name={isBookmarked ? 'heart' : 'heart-outline'}
            size={22}
            color={isBookmarked ? colors.error : '#fff'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {job.title}
        </Text>

        <Text style={[styles.employer, { color: colors.textSecondary }]} numberOfLines={1}>
          Employer
        </Text>

        <View style={styles.metaRow}>
          {job.distance !== undefined && (
            <View style={[styles.metaBadge, { backgroundColor: colors.surfaceSecondary }]}>
              <Ionicons name="location-outline" size={12} color={colors.textSecondary} />
              <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                {formatDistance(job.distance)}
              </Text>
            </View>
          )}
          <View style={[styles.metaBadge, { backgroundColor: colors.surfaceSecondary }]}>
            <Ionicons name="time-outline" size={12} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {job.duration}
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.payContainer}>
            <Text style={[styles.payAmount, { color: colors.primary }]}>
              {formatCurrency(job.budget)}
            </Text>
            <Text style={[styles.payType, { color: colors.textSecondary }]}>
              /{job.budgetType === 'hourly' ? 'hr' : 'fixed'}
            </Text>
          </View>

          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={14} color={colors.warning} />
            <Text style={[styles.ratingText, { color: colors.textSecondary }]}>
              {job.rating.toFixed(1)}
            </Text>
            <Text style={[styles.reviewCount, { color: colors.textTertiary }]}>
              ({job.reviewCount})
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    borderRadius: Layout.cardBorderRadius,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: Layout.spacing.md,
  },
  imageContainer: {
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: IMAGE_HEIGHT,
  },
  categoryBadge: {
    position: 'absolute',
    top: Layout.spacing.sm,
    left: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.buttonBorderRadius,
  },
  categoryText: {
    fontSize: Layout.fontSize.xs,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  urgentBadge: {
    position: 'absolute',
    top: Layout.spacing.sm,
    right: 48,
    backgroundColor: '#EF4444',
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.buttonBorderRadius,
  },
  urgentText: {
    color: '#fff',
    fontSize: Layout.fontSize.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  featuredBadge: {
    position: 'absolute',
    bottom: Layout.spacing.sm,
    left: Layout.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: 3,
    borderRadius: Layout.buttonBorderRadius,
  },
  featuredText: {
    color: '#fff',
    fontSize: Layout.fontSize.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  bookmarkButton: {
    position: 'absolute',
    top: Layout.spacing.sm,
    right: Layout.spacing.sm,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: Layout.spacing.lg,
  },
  title: {
    fontSize: Layout.fontSize.lg,
    fontWeight: '700',
    lineHeight: 22,
    marginBottom: Layout.spacing.xs,
  },
  employer: {
    fontSize: Layout.fontSize.sm,
    marginBottom: Layout.spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Layout.spacing.sm,
    marginBottom: Layout.spacing.md,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.buttonBorderRadius,
  },
  metaText: {
    fontSize: Layout.fontSize.xs,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  payContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  payAmount: {
    fontSize: Layout.fontSize.xl,
    fontWeight: '800',
  },
  payType: {
    fontSize: Layout.fontSize.sm,
    marginLeft: 2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
  reviewCount: {
    fontSize: Layout.fontSize.xs,
  },
});

export default JobCard;
