import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

import JobCard from '../../components/jobs/JobCard';
import StudentCard from '../../components/students/StudentCard';
import CompanyCard from '../../components/companies/CompanyCard';
import SearchBar from '../../components/ui/SearchBar';
import FilterChips from '../../components/ui/FilterChips';
import LoadingSkeleton from '../../components/ui/LoadingSkeleton';
import { services } from '../../services/api';
import { useTheme } from '../../hooks/useTheme';
import { useBookmarkStore } from '../../store/bookmarks';
import { CATEGORIES } from '../../constants/categories';
import { Layout } from '../../constants/layout';

const FILTER_OPTIONS = [
  { label: 'Today', value: 'today', icon: 'today' as const },
  { label: 'Tomorrow', value: 'tomorrow', icon: 'calendar-clear' as const },
  { label: 'Weekend', value: 'weekend', icon: 'calendar' as const },
  { label: 'Part Time', value: 'part_time', icon: 'time' as const },
  { label: 'Full Time', value: 'full_time', icon: 'briefcase' as const },
];

const HORIZONTAL_MARGIN = Layout.padding.lg;
const JOB_CARD_WIDTH = Layout.window.width - HORIZONTAL_MARGIN * 2;
const CATEGORY_CARD_WIDTH = 82;
const STUDENT_CARD_WIDTH = Layout.window.width * 0.75;
const COMPANY_CARD_WIDTH = Layout.window.width * 0.7;

export default function HomeScreen() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarkStore();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('');

  const {
    data: featuredJobs,
    isLoading: featuredLoading,
    isError: featuredError,
    refetch: refetchFeatured,
  } = useQuery({
    queryKey: ['featured-jobs'],
    queryFn: () => services.jobs.getFeaturedJobs(),
  });

  const {
    data: urgentJobs,
    isLoading: urgentLoading,
    isError: urgentError,
    refetch: refetchUrgent,
  } = useQuery({
    queryKey: ['urgent-jobs'],
    queryFn: () => services.jobs.getUrgentJobs(),
  });

  const {
    data: nearbyJobs,
    isLoading: nearbyLoading,
    isError: nearbyError,
    refetch: refetchNearby,
  } = useQuery({
    queryKey: ['nearby-jobs'],
    queryFn: () => services.jobs.getJobs(),
  });

  const {
    data: students,
    isLoading: studentsLoading,
    isError: studentsError,
    refetch: refetchStudents,
  } = useQuery({
    queryKey: ['popular-students'],
    queryFn: () => services.students.getStudents(),
  });

  const {
    data: companies,
    isLoading: companiesLoading,
    isError: companiesError,
    refetch: refetchCompanies,
  } = useQuery({
    queryKey: ['companies-hiring'],
    queryFn: () => services.companies.getCompanies(),
  });

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([
      refetchFeatured(),
      refetchUrgent(),
      refetchNearby(),
      refetchStudents(),
      refetchCompanies(),
    ]);
    setRefreshing(false);
  }, [refetchFeatured, refetchUrgent, refetchNearby, refetchStudents, refetchCompanies]);

  const toggleBookmark = useCallback(
    (jobId: string) => {
      if (isBookmarked(jobId)) {
        removeBookmark(jobId);
      } else {
        addBookmark(jobId);
      }
    },
    [isBookmarked, addBookmark, removeBookmark],
  );

  const navigateToJob = useCallback(
    (job: { id: string }) => {
      router.push({ pathname: '/job/[id]', params: { id: job.id } });
    },
    [router],
  );

  const navigateToStudent = useCallback(
    (student: { id: string }) => {
      router.push({ pathname: '/student/[id]', params: { id: student.id } });
    },
    [router],
  );

  const navigateToCompany = useCallback(
    (company: { id: string }) => {
      router.push({ pathname: '/company/[id]', params: { id: company.id } });
    },
    [router],
  );

  const renderSectionHeader = (title: string, onSeeAll: () => void) => (
    <View style={styles.sectionHeader}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      <TouchableOpacity onPress={onSeeAll} accessibilityLabel={`See all ${title}`}>
        <Text style={[styles.seeAll, { color: colors.primary }]}>See All</Text>
      </TouchableOpacity>
    </View>
  );

  const renderHorizontalScroll = (
    content: React.ReactNode,
    style?: any,
  ) => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.horizontalScroll, style]}
    >
      {content}
    </ScrollView>
  );

  const renderJobLoading = () => (
    <View style={styles.loadingRow}>
      {[1, 2].map((i) => (
        <View key={i} style={{ width: JOB_CARD_WIDTH, marginRight: Layout.spacing.md }}>
          <LoadingSkeleton variant="card" />
        </View>
      ))}
    </View>
  );

  const renderError = (message: string, onRetry: () => void) => (
    <View style={styles.errorContainer}>
      <Ionicons name="alert-circle-outline" size={28} color={colors.error} />
      <Text style={[styles.errorText, { color: colors.textSecondary }]}>{message}</Text>
      <TouchableOpacity
        onPress={onRetry}
        style={[styles.retryButton, { backgroundColor: colors.primary }]}
        accessibilityLabel="Retry loading"
      >
        <Text style={styles.retryText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      >
        <Animated.View entering={FadeIn.duration(400)} style={styles.headerSection}>
          <View style={styles.greetingRow}>
            <View style={styles.greetingTextContainer}>
              <Text style={[styles.greeting, { color: colors.textSecondary }]}>{greeting}</Text>
              <Text style={[styles.title, { color: colors.text }]}>Find your perfect job</Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/profile')}
              accessibilityLabel="Profile"
              style={[styles.profileButton, { backgroundColor: colors.surfaceSecondary }]}
            >
              <Ionicons name="person" size={22} color={colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color={colors.primary} />
            <Text style={[styles.locationText, { color: colors.textSecondary }]}>
              San Francisco, CA
            </Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.searchSection}>
          <SearchBar
            value=""
            onChangeText={() => {}}
            placeholder="Search jobs, skills, or companies..."
            onFocus={() => router.push('/explore')}
          />
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(150)}>
          <FilterChips
            options={FILTER_OPTIONS}
            selected={selectedFilter}
            onSelect={setSelectedFilter}
            style={styles.filterChips}
          />
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(200)} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Categories</Text>
          {renderHorizontalScroll(
            CATEGORIES.map((cat, index) => (
              <Animated.View
                key={cat.id}
                entering={FadeInDown.delay(200 + index * 40).springify()}
              >
                <TouchableOpacity
                  style={[styles.categoryCard, { backgroundColor: cat.color + '15' }]}
                  onPress={() =>
                    router.push({
                      pathname: '/explore',
                      params: { category: cat.name.toLowerCase() },
                    })
                  }
                  accessibilityLabel={`${cat.name} category`}
                >
                  <View style={[styles.categoryIconBg, { backgroundColor: cat.color + '25' }]}>
                    <Ionicons name={cat.icon as any} size={24} color={cat.color} />
                  </View>
                  <Text style={[styles.categoryName, { color: colors.text }]} numberOfLines={1}>
                    {cat.name}
                  </Text>
                  <Text style={[styles.categoryCount, { color: colors.textTertiary }]}>
                    {cat.jobCount} jobs
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            )),
            { paddingLeft: HORIZONTAL_MARGIN },
          )}
        </Animated.View>

        <View style={styles.section}>
          {renderSectionHeader('Featured Jobs', () =>
            router.push({ pathname: '/explore', params: { filter: 'featured' } }),
          )}
          {featuredLoading
            ? renderJobLoading()
            : featuredError
              ? renderError('Could not load featured jobs', () => refetchFeatured())
              : renderHorizontalScroll(
                  featuredJobs?.map((job, index) => (
                    <Animated.View
                      key={job.id}
                      entering={FadeInDown.delay(index * 80).springify()}
                      style={{ width: JOB_CARD_WIDTH, marginRight: Layout.spacing.md }}
                    >
                      <JobCard
                        job={job}
                        onPress={() => navigateToJob(job)}
                        onBookmark={() => toggleBookmark(job.id)}
                        isBookmarked={isBookmarked(job.id)}
                      />
                    </Animated.View>
                  )),
                  { paddingLeft: HORIZONTAL_MARGIN },
                )}
        </View>

        <View style={styles.section}>
          {renderSectionHeader('Nearby Jobs', () =>
            router.push({ pathname: '/explore', params: { sort: 'distance' } }),
          )}
          {nearbyLoading
            ? renderJobLoading()
            : nearbyError
              ? renderError('Could not load nearby jobs', () => refetchNearby())
              : renderHorizontalScroll(
                  nearbyJobs?.map((job, index) => (
                    <Animated.View
                      key={job.id}
                      entering={FadeInDown.delay(index * 80).springify()}
                      style={{ width: JOB_CARD_WIDTH, marginRight: Layout.spacing.md }}
                    >
                      <JobCard
                        job={job}
                        onPress={() => navigateToJob(job)}
                        onBookmark={() => toggleBookmark(job.id)}
                        isBookmarked={isBookmarked(job.id)}
                      />
                    </Animated.View>
                  )),
                  { paddingLeft: HORIZONTAL_MARGIN },
                )}
        </View>

        <View style={styles.section}>
          {renderSectionHeader('Urgent Jobs', () =>
            router.push({ pathname: '/explore', params: { urgent: 'true' } }),
          )}
          {urgentLoading
            ? renderJobLoading()
            : urgentError
              ? renderError('Could not load urgent jobs', () => refetchUrgent())
              : renderHorizontalScroll(
                  urgentJobs?.map((job, index) => (
                    <Animated.View
                      key={job.id}
                      entering={FadeInDown.delay(index * 80).springify()}
                      style={{ width: JOB_CARD_WIDTH, marginRight: Layout.spacing.md }}
                    >
                      <JobCard
                        job={job}
                        onPress={() => navigateToJob(job)}
                        onBookmark={() => toggleBookmark(job.id)}
                        isBookmarked={isBookmarked(job.id)}
                      />
                    </Animated.View>
                  )),
                  { paddingLeft: HORIZONTAL_MARGIN },
                )}
        </View>

        <View style={styles.section}>
          {renderSectionHeader('Popular Students', () =>
            router.push({ pathname: '/explore', params: { tab: 'students' } }),
          )}
          {studentsLoading ? (
            <View style={styles.loadingRow}>
              {[1, 2].map((i) => (
                <View key={i} style={{ width: STUDENT_CARD_WIDTH, marginRight: Layout.spacing.md }}>
                  <LoadingSkeleton variant="card" />
                </View>
              ))}
            </View>
          ) : studentsError ? (
            renderError('Could not load students', () => refetchStudents())
          ) : (
            renderHorizontalScroll(
              students?.map((student, index) => (
                <Animated.View
                  key={student.id}
                  entering={FadeInDown.delay(index * 80).springify()}
                  style={{ width: STUDENT_CARD_WIDTH, marginRight: Layout.spacing.md }}
                >
                  <StudentCard
                    student={student}
                    onPress={() => navigateToStudent(student)}
                    onContact={() =>
                      router.push({
                        pathname: '/chat',
                        params: { studentId: student.id },
                      })
                    }
                  />
                </Animated.View>
              )),
              { paddingLeft: HORIZONTAL_MARGIN },
            )
          )}
        </View>

        <View style={[styles.section, styles.lastSection]}>
          {renderSectionHeader('Companies Hiring', () =>
            router.push({ pathname: '/explore', params: { tab: 'companies' } }),
          )}
          {companiesLoading ? (
            <View style={styles.loadingRow}>
              {[1, 2].map((i) => (
                <View key={i} style={{ width: COMPANY_CARD_WIDTH, marginRight: Layout.spacing.md }}>
                  <LoadingSkeleton variant="card" />
                </View>
              ))}
            </View>
          ) : companiesError ? (
            renderError('Could not load companies', () => refetchCompanies())
          ) : (
            renderHorizontalScroll(
              companies?.map((company, index) => (
                <Animated.View
                  key={company.id}
                  entering={FadeInDown.delay(index * 80).springify()}
                  style={{ width: COMPANY_CARD_WIDTH, marginRight: Layout.spacing.md }}
                >
                  <CompanyCard
                    company={company}
                    onPress={() => navigateToCompany(company)}
                  />
                </Animated.View>
              )),
              { paddingLeft: HORIZONTAL_MARGIN },
            )
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Layout.spacing.xxxl + 20,
  },
  headerSection: {
    paddingHorizontal: Layout.padding.lg,
    paddingTop: Layout.spacing.md,
  },
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greetingTextContainer: {
    flex: 1,
    marginRight: Layout.spacing.md,
  },
  greeting: {
    fontSize: Layout.fontSize.md,
    fontWeight: '500',
    marginBottom: 2,
  },
  title: {
    fontSize: Layout.fontSize.xxl,
    fontWeight: '800',
    lineHeight: 30,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Layout.spacing.sm,
    gap: 4,
  },
  locationText: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '500',
  },
  searchSection: {
    paddingHorizontal: Layout.padding.lg,
    marginTop: Layout.spacing.lg,
  },
  filterChips: {
    paddingHorizontal: Layout.padding.lg,
  },
  section: {
    marginTop: Layout.spacing.xl,
  },
  lastSection: {
    marginBottom: Layout.spacing.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Layout.padding.lg,
    marginBottom: Layout.spacing.md,
  },
  sectionTitle: {
    fontSize: Layout.fontSize.xl,
    fontWeight: '700',
  },
  seeAll: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
  horizontalScroll: {
    paddingRight: Layout.padding.lg,
  },
  categoryCard: {
    width: CATEGORY_CARD_WIDTH,
    alignItems: 'center',
    paddingVertical: Layout.spacing.md,
    paddingHorizontal: Layout.spacing.sm,
    borderRadius: Layout.cardBorderRadius,
    marginRight: Layout.spacing.sm,
  },
  categoryIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Layout.spacing.xs,
  },
  categoryName: {
    fontSize: Layout.fontSize.xs,
    fontWeight: '600',
    textAlign: 'center',
  },
  categoryCount: {
    fontSize: Layout.fontSize.xs - 1,
    fontWeight: '500',
    marginTop: 1,
  },
  loadingRow: {
    flexDirection: 'row',
    paddingLeft: Layout.padding.lg,
  },
  errorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.xxl,
    paddingHorizontal: Layout.padding.lg,
  },
  errorText: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '500',
    marginTop: Layout.spacing.sm,
    marginBottom: Layout.spacing.md,
    textAlign: 'center',
  },
  retryButton: {
    paddingHorizontal: Layout.padding.lg,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.buttonBorderRadius,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
});
