import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Student } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';
import { formatDistance, formatCurrency } from '../../utils/format';

const StudentCard = React.memo<{
  student: Student;
  onPress?: () => void;
  onContact?: () => void;
  style?: any;
}>(({ student, onPress, onContact, style }) => {
  const { colors } = useTheme();

  const displaySkills = student.skills.slice(0, 3);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.card, shadowColor: colors.shadow }, style]}
      accessibilityRole="button"
      accessibilityLabel={`${student.name}, ${student.university}, ${formatCurrency(student.hourlyRate)}/hr`}
    >
      <Image
        source={{ uri: student.photo }}
        style={styles.avatar}
        accessibilityRole="image"
        accessibilityLabel={`${student.name}'s photo`}
      />

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {student.name}
          </Text>
        </View>

        <Text style={[styles.university, { color: colors.textSecondary }]} numberOfLines={1}>
          {student.university}
        </Text>

        <View style={styles.metaRow}>
          {student.distance !== undefined && (
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={12} color={colors.textSecondary} />
              <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                {formatDistance(student.distance)}
              </Text>
            </View>
          )}
          <View style={styles.metaItem}>
            <Ionicons name="briefcase-outline" size={12} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {student.completedJobs} jobs
            </Text>
          </View>
        </View>

        <View style={styles.ratingRow}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Ionicons
              key={star}
              name={star <= Math.round(student.rating) ? 'star' : 'star-outline'}
              size={13}
              color={colors.warning}
            />
          ))}
          <Text style={[styles.ratingNum, { color: colors.textSecondary }]}>
            {student.rating.toFixed(1)}
          </Text>
        </View>

        {displaySkills.length > 0 && (
          <View style={styles.skillsRow}>
            {displaySkills.map((skill, index) => (
              <View
                key={index}
                style={[styles.skillBadge, { backgroundColor: colors.primaryLight }]}
              >
                <Text style={[styles.skillText, { color: colors.primary }]}>
                  {skill}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={styles.right}>
        <Text style={[styles.rateAmount, { color: colors.primary }]}>
          {formatCurrency(student.hourlyRate)}
        </Text>
        <Text style={[styles.rateLabel, { color: colors.textSecondary }]}>/hr</Text>

        <TouchableOpacity
          style={[styles.contactButton, { backgroundColor: colors.primary }]}
          onPress={onContact}
          hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
          accessibilityRole="button"
          accessibilityLabel={`Contact ${student.name}`}
        >
          <Ionicons name="chatbubble-ellipses" size={16} color="#fff" />
          <Text style={styles.contactText}>Contact</Text>
        </TouchableOpacity>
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
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  info: {
    flex: 1,
    marginLeft: Layout.spacing.md,
    marginRight: Layout.spacing.sm,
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
  university: {
    fontSize: Layout.fontSize.sm,
    marginBottom: Layout.spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Layout.spacing.md,
    marginBottom: Layout.spacing.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    fontSize: Layout.fontSize.xs,
    fontWeight: '500',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1,
    marginBottom: Layout.spacing.sm,
  },
  ratingNum: {
    fontSize: Layout.fontSize.xs,
    fontWeight: '600',
    marginLeft: 4,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Layout.spacing.xs,
  },
  skillBadge: {
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: 2,
    borderRadius: Layout.buttonBorderRadius,
  },
  skillText: {
    fontSize: Layout.fontSize.xs,
    fontWeight: '600',
  },
  right: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  rateAmount: {
    fontSize: Layout.fontSize.xl,
    fontWeight: '800',
  },
  rateLabel: {
    fontSize: Layout.fontSize.xs,
    marginBottom: Layout.spacing.sm,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.buttonBorderRadius,
    minWidth: 80,
    justifyContent: 'center',
  },
  contactText: {
    color: '#fff',
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
});

export default StudentCard;
