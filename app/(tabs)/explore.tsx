import { useState, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { services } from '../../services/api';
import { useTheme } from '../../hooks/useTheme';
import { useBookmarkStore } from '../../store';
import { JobCard } from '../../components/jobs';
import { SearchBar, FilterChips, EmptyState, LoadingSkeleton } from '../../components/ui';
import { CATEGORIES } from '../../constants/categories';
import { Layout } from '../../constants/layout';
import { FilterOptions, JobCategory, JobType, EmployerType } from '../../types';

const JOB_TYPES = [
  { label: 'Today', value: 'today' },
  { label: 'Tomorrow', value: 'tomorrow' },
  { label: 'Weekend', value: 'weekend' },
  { label: 'Part-time', value: 'part_time' },
  { label: 'Full-time', value: 'full_time' },
];

const EMPLOYER_TYPES = [
  { label: 'All', value: 'all' },
  { label: 'Household', value: 'household' },
  { label: 'Company', value: 'company' },
];

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams();
  const { colors } = useTheme();
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarkStore();

  const [searchQuery, setSearchQuery] = useState((params.query as string) || '');
  const [selectedCategory, setSelectedCategory] = useState<string>((params.category as string) || 'all');
  const [selectedJobType, setSelectedJobType] = useState<string>('all');
  const [selectedEmployer, setSelectedEmployer] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);

  const filters = useMemo(() => ({
    query: searchQuery,
    category: selectedCategory,
    employerType: selectedEmployer,
  }), [searchQuery, selectedCategory, selectedEmployer]);

  const { data: jobs, isLoading, refetch } = useQuery({
    queryKey: ['explore-jobs', filters],
    queryFn: () => services.jobs.getJobs(filters),
  });

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const handleBookmark = useCallback((jobId: string) => {
    if (isBookmarked(jobId)) removeBookmark(jobId);
    else addBookmark(jobId);
  }, [isBookmarked, addBookmark, removeBookmark]);

  const categoryOptions = useMemo(() => [
    { label: 'All', value: 'all', icon: 'grid' as const },
    ...CATEGORIES.map(c => ({ label: c.name, value: c.name.toLowerCase(), icon: c.icon as any })),
  ], []);

  const renderJob = useCallback(({ item }: any) => (
    <JobCard
      job={item}
      onPress={() => router.push({ pathname: `/job/${item.id}` })}
      onBookmark={() => handleBookmark(item.id)}
      isBookmarked={isBookmarked(item.id)}
    />
  ), [router, handleBookmark, isBookmarked]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search jobs, skills, companies..."
        style={styles.searchBar}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
        contentContainerStyle={styles.filterContent}
      >
        <FilterChips
          options={categoryOptions.slice(0, 8)}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </ScrollView>

      <View style={styles.secondaryFilters}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {EMPLOYER_TYPES.map(et => (
            <TouchableOpacity
              key={et.value}
              style={[
                styles.filterChip,
                { backgroundColor: selectedEmployer === et.value ? colors.primary : colors.surfaceSecondary },
              ]}
              onPress={() => setSelectedEmployer(et.value)}
            >
              <Text style={[
                styles.filterChipText,
                { color: selectedEmployer === et.value ? '#FFFFFF' : colors.textSecondary },
              ]}>{et.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {isLoading ? (
        <LoadingSkeleton variant="card" count={5} />
      ) : !jobs || jobs.length === 0 ? (
        <EmptyState
          icon="search-outline"
          title="No Jobs Found"
          description="Try adjusting your filters or search query"
        />
      ) : (
        <FlashList
          data={jobs}
          renderItem={renderJob}
          estimatedItemSize={160}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchBar: { marginHorizontal: 16, marginTop: 8 },
  filterRow: { maxHeight: 44, marginTop: 12 },
  filterContent: { paddingHorizontal: 16, gap: 8 },
  secondaryFilters: { paddingHorizontal: 16, marginTop: 8, marginBottom: 4 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, marginRight: 8 },
  filterChipText: { fontSize: 13, fontWeight: '600' },
  list: { padding: 16, paddingBottom: 32 },
});
