import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Company } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';
import { formatDistance } from '../../utils/format';

const CompanyCard = React.memo<{
  company: Company;
  onPress?: () => void;
  style?: any;
}>(({ company, onPress, style }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.card, shadowColor: colors.shadow }, style]}
      accessibilityRole="button"
      accessibilityLabel={`${company.name}, ${company.industry}, ${company.rating} stars`}
    >
      <View style={styles.logoContainer}>
        <Image
          source={{ uri: company.logo }}
          style={styles.logo}
          accessibilityRole="image"
          accessibilityLabel={`${company.name} logo`}
        />
        {company.verified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={18} color="#2563EB" />
          </View>
        )}
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {company.name}
          </Text>
          {company.verified && (
            <Ionicons name="checkmark-circle" size={16} color="#2563EB" style={styles.verifiedIcon} />
          )}
        </View>

        <Text style={[styles.industry, { color: colors.textSecondary }]} numberOfLines={1}>
          {company.industry}
        </Text>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color={colors.warning} />
          <Text style={[styles.ratingText, { color: colors.text }]}>
            {company.rating.toFixed(1)}
          </Text>
          <Text style={[styles.reviewCount, { color: colors.textSecondary }]}>
            ({company.openJobs} open jobs)
          </Text>
        </View>

        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={13} color={colors.textSecondary} />
          <Text style={[styles.locationText, { color: colors.textSecondary }]} numberOfLines={1}>
            {company.location}
          </Text>
          {company.distance !== undefined && (
            <Text style={[styles.distanceText, { color: colors.textTertiary }]}>
              · {formatDistance(company.distance)}
            </Text>
          )}
        </View>
      </View>

      <View style={styles.arrow}>
        <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Layout.cardBorderRadius,
    padding: Layout.spacing.lg,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: Layout.spacing.md,
  },
  logoContainer: {
    position: 'relative',
    marginRight: Layout.spacing.md,
  },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  info: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  name: {
    fontSize: Layout.fontSize.lg,
    fontWeight: '700',
  },
  verifiedIcon: {
    marginLeft: 4,
  },
  industry: {
    fontSize: Layout.fontSize.sm,
    marginBottom: Layout.spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Layout.spacing.xs,
  },
  ratingText: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
  reviewCount: {
    fontSize: Layout.fontSize.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  locationText: {
    fontSize: Layout.fontSize.xs,
    fontWeight: '500',
    flexShrink: 1,
  },
  distanceText: {
    fontSize: Layout.fontSize.xs,
    fontWeight: '500',
  },
  arrow: {
    marginLeft: Layout.spacing.sm,
  },
});

export default CompanyCard;
