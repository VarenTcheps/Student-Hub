import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Share, Platform } from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { services } from '../../services/api';
import { useTheme } from '../../hooks/useTheme';
import { useBookmarkStore } from '../../store';
import { Rating, Badge, Button, Card, Avatar, LoadingSkeleton } from '../../components/ui';
import { getCompanyById } from '../../mocks/companies';
import { getStudentById } from '../../mocks/students';
import { Layout } from '../../constants/layout';
import { formatCurrency } from '../../utils/format';

export default function JobDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarkStore();

  const { data: job, isLoading } = useQuery({
    queryKey: ['job', id],
    queryFn: () => services.jobs.getJobById(id!),
    enabled: !!id,
  });

  const bookmarked = isBookmarked(id!);

  const handleShare = async () => {
    if (!job) return;
    try {
      await Share.share({ title: job.title, message: `Check out this job: ${job.title} - $${job.budget}` });
    } catch {}
  };

  const employer = job ? (
    job.employerType === 'company' ? getCompanyById(job.employerId) : getStudentById(job.employerId)
  ) : null;

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <LoadingSkeleton variant="detail" count={1} />
      </View>
    );
  }

  if (!job) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Ionicons name="alert-circle-outline" size={48} color={colors.textTertiary} />
        <Text style={[styles.errorText, { color: colors.textSecondary }]}>Job not found</Text>
        <Button title="Go Back" onPress={() => router.back()} variant="outline" style={{ marginTop: 16 }} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.heroContainer}>
          {job.images.length > 0 ? (
            <Image source={{ uri: job.images[0] }} style={styles.heroImage} />
          ) : (
            <View style={[styles.heroPlaceholder, { backgroundColor: colors.primaryLight }]}>
              <Ionicons name="briefcase" size={64} color={colors.primary} />
            </View>
          )}
          <View style={[styles.heroOverlay, { backgroundColor: colors.overlay }]} />
          <View style={[styles.heroActions, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity onPress={() => router.back()} style={[styles.iconButton, { backgroundColor: colors.glass }]} accessibilityLabel="Go back">
              <Ionicons name="arrow-back" size={24} color={colors.text} />
            </TouchableOpacity>
            <View style={styles.heroRightActions}>
              <TouchableOpacity onPress={handleShare} style={[styles.iconButton, { backgroundColor: colors.glass }]} accessibilityLabel="Share job">
                <Ionicons name="share-outline" size={22} color={colors.text} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => bookmarked ? removeBookmark(job.id) : addBookmark(job.id)}
                style={[styles.iconButton, { backgroundColor: colors.glass }]}
                accessibilityLabel={bookmarked ? "Remove from saved" : "Save job"}
              >
                <Ionicons name={bookmarked ? "bookmark" : "bookmark-outline"} size={22} color={bookmarked ? colors.primary : colors.text} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.heroBadge}>
            <Badge label={job.category.replace('_', ' ')} variant="primary" />
            {job.urgent && <Badge label="URGENT" variant="error" />}
          </View>
        </View>

        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.text }]}>{job.title}</Text>

          <View style={styles.ratingRow}>
            <Rating rating={job.rating} size="sm" showValue />
            <Text style={[styles.reviewCount, { color: colors.textSecondary }]}>
              ({job.reviewCount} reviews)
            </Text>
          </View>

          <Card style={styles.employerCard}>
            {employer && (
              <TouchableOpacity style={styles.employerInfo} onPress={() => {
                if (job.employerType === 'company') router.push(`/company/${job.employerId}`);
                else router.push(`/student/${job.employerId}`);
              }}>
                <Avatar source={'photo' in employer ? employer.photo : employer.logo} size="md" name={employer.name} />
                <View style={styles.employerText}>
                  <Text style={[styles.employerName, { color: colors.text }]}>{employer.name}</Text>
                  <Text style={[styles.employerType, { color: colors.textSecondary }]}>
                    {job.employerType === 'company' ? 'Company' : 'Student'} • {job.location}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
              </TouchableOpacity>
            )}
          </Card>

          <View style={styles.detailsGrid}>
            <Card style={styles.detailItem}>
              <Ionicons name="cash" size={20} color={colors.secondary} />
              <Text style={[styles.detailValue, { color: colors.text }]}>{formatCurrency(job.budget)}</Text>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>{job.budgetType}</Text>
            </Card>
            <Card style={styles.detailItem}>
              <Ionicons name="time-outline" size={20} color={colors.primary} />
              <Text style={[styles.detailValue, { color: colors.text }]}>{job.startTime}</Text>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>to {job.endTime}</Text>
            </Card>
            <Card style={styles.detailItem}>
              <Ionicons name="calendar-outline" size={20} color={colors.accent} />
              <Text style={[styles.detailValue, { color: colors.text }]}>{job.date}</Text>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>{job.duration}</Text>
            </Card>
            <Card style={styles.detailItem}>
              <Ionicons name="location-outline" size={20} color={colors.warning ?? '#F59E0B'} />
              <Text style={[styles.detailValue, { color: colors.text }]}>{job.distance ? `${job.distance}km` : '-'}</Text>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>away</Text>
            </Card>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Description</Text>
            <Text style={[styles.description, { color: colors.textSecondary }]}>{job.description}</Text>
          </View>

          {job.requirements.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Requirements</Text>
              {job.requirements.map((req, i) => (
                <View key={i} style={styles.requirementRow}>
                  <Ionicons name="checkmark-circle" size={18} color={colors.success} />
                  <Text style={[styles.requirementText, { color: colors.textSecondary }]}>{req}</Text>
                </View>
              ))}
            </View>
          )}

          {job.skills.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Skills Needed</Text>
              <View style={styles.skillsRow}>
                {job.skills.map((skill, i) => (
                  <Badge key={i} label={skill} variant="primary" />
                ))}
              </View>
            </View>
          )}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Location</Text>
            <View style={[styles.mapPlaceholder, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}>
              <Ionicons name="map" size={32} color={colors.textTertiary} />
              <Text style={[styles.mapText, { color: colors.textSecondary }]}>{job.location}</Text>
              <Text style={[styles.mapSubtext, { color: colors.textTertiary }]}>Map view available in app</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <View style={styles.applyInfo}>
          <Text style={[styles.applyPrice, { color: colors.text }]}>{formatCurrency(job.budget)}</Text>
          <Text style={[styles.applyType, { color: colors.textSecondary }]}>{job.budgetType}</Text>
        </View>
        <Button title="Apply Now" onPress={() => router.push(`/chat/${job.employerId}`)} variant="primary" style={{ flex: 1 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  errorText: { fontSize: 16, marginTop: 12 },
  heroContainer: { height: 260, position: 'relative' },
  heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  heroPlaceholder: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  heroOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  heroActions: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16 },
  heroRightActions: { flexDirection: 'row', gap: 8 },
  iconButton: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  heroBadge: { position: 'absolute', bottom: 16, left: 16, flexDirection: 'row', gap: 8 },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: '700', lineHeight: 32 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
  reviewCount: { fontSize: 14 },
  employerCard: { marginTop: 16, padding: 12 },
  employerInfo: { flexDirection: 'row', alignItems: 'center' },
  employerText: { flex: 1, marginLeft: 12 },
  employerName: { fontSize: 16, fontWeight: '600' },
  employerType: { fontSize: 13, marginTop: 2 },
  detailsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  detailItem: { width: (Layout.window.width - 56) / 2, padding: 14, alignItems: 'center', gap: 4 },
  detailValue: { fontSize: 16, fontWeight: '700', marginTop: 4 },
  detailLabel: { fontSize: 12 },
  section: { marginTop: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  description: { fontSize: 15, lineHeight: 24 },
  requirementRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  requirementText: { fontSize: 14, flex: 1 },
  skillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  mapPlaceholder: { height: 160, borderRadius: 16, borderWidth: 1, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', gap: 8 },
  mapText: { fontSize: 15, fontWeight: '600' },
  mapSubtext: { fontSize: 12 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', padding: 16, paddingBottom: Platform.OS === 'ios' ? 34 : 16, borderTopWidth: 0.5 },
  applyInfo: { marginRight: 16 },
  applyPrice: { fontSize: 20, fontWeight: '700' },
  applyType: { fontSize: 13, textTransform: 'capitalize' },
});
