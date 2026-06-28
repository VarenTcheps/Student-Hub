import { useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useTheme';
import { useBookmarkStore } from '../store';
import { JOBS } from '../mocks/jobs';
import { JobCard } from '../components/jobs';
import { EmptyState } from '../components/ui';

export default function SavedJobsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { bookmarks, removeBookmark } = useBookmarkStore();

  const savedJobs = JOBS.filter(j => bookmarks.includes(j.id));

  const renderJob = useCallback(({ item }: any) => (
    <JobCard
      job={item}
      onPress={() => router.push(`/job/${item.id}`)}
      onBookmark={() => removeBookmark(item.id)}
      isBookmarked
    />
  ), [router, removeBookmark]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Saved Jobs</Text>
        <View style={{ width: 24 }} />
      </View>

      {savedJobs.length === 0 ? (
        <EmptyState icon="bookmark-outline" title="No Saved Jobs" description="Save jobs you're interested in to find them later" />
      ) : (
        <FlashList data={savedJobs} renderItem={renderJob} estimatedItemSize={160} contentContainerStyle={styles.list} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  list: { padding: 16, paddingBottom: 32 },
});
