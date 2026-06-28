import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { useTheme } from '../../hooks/useTheme';
import { Avatar, Badge, Card, Rating, Button } from '../../components/ui';
import { getCompanyById } from '../../mocks/companies';
import { JobCard } from '../../components/jobs';
import { services } from '../../services/api';
import { Layout } from '../../constants/layout';

export default function CompanyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const company = getCompanyById(id!);

  const { data: companyJobs } = useQuery({
    queryKey: ['company-jobs', id],
    queryFn: () => services.jobs.getJobs({ employerId: id }),
  });

  if (!company) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Ionicons name="business-outline" size={48} color={colors.textTertiary} />
        <Text style={{ color: colors.textSecondary, marginTop: 12 }}>Company not found</Text>
        <Button title="Go Back" onPress={() => router.back()} variant="outline" style={{ marginTop: 16 }} />
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.header, { paddingTop: 48 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.profile}>
        <Avatar source={company.logo} size="xl" name={company.name} />
        <View style={styles.nameRow}>
          <Text style={[styles.name, { color: colors.text }]}>{company.name}</Text>
          {company.verified && (
            <Ionicons name="checkmark-circle" size={20} color="#3B82F6" />
          )}
        </View>
        <Text style={[styles.industry, { color: colors.textSecondary }]}>{company.industry}</Text>

        <View style={[styles.statsRow, { backgroundColor: colors.surface }]}>
          <View style={styles.stat}>
            <Rating rating={company.rating} size="sm" showValue />
            <Text style={[styles.statLabel, { color: colors.textTertiary }]}>Rating</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.stat}>
            <Text style={[styles.statNumber, { color: colors.text }]}>{company.openJobs}</Text>
            <Text style={[styles.statLabel, { color: colors.textTertiary }]}>Open Jobs</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.stat}>
            <Ionicons name="location" size={18} color={colors.textSecondary} />
            <Text style={[styles.statLabel, { color: colors.textTertiary }]}>{company.location.split(',')[0]}</Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Card style={styles.card}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>{company.description}</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Contact</Text>
          <View style={styles.contactItem}>
            <Ionicons name="globe-outline" size={18} color={colors.textSecondary} />
            <Text style={[styles.contactText, { color: colors.primary }]}>{company.website}</Text>
          </View>
          <View style={styles.contactItem}>
            <Ionicons name="call-outline" size={18} color={colors.textSecondary} />
            <Text style={[styles.contactText, { color: colors.text }]}>{company.phone}</Text>
          </View>
          <View style={styles.contactItem}>
            <Ionicons name="mail-outline" size={18} color={colors.textSecondary} />
            <Text style={[styles.contactText, { color: colors.text }]}>{company.email}</Text>
          </View>
        </Card>

        {companyJobs && companyJobs.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Open Positions ({companyJobs.length})</Text>
            {companyJobs.slice(0, 5).map(job => (
              <JobCard key={job.id} job={job} onPress={() => router.push(`/job/${job.id}`)} onBookmark={() => {}} isBookmarked={false} />
            ))}
          </View>
        )}

        <View style={{ paddingHorizontal: 4, marginBottom: 32 }}>
          <Button title="Send Message" onPress={() => router.push(`/chat/${company.id}`)} variant="primary" fullWidth size="lg" />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingBottom: 8 },
  backBtn: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  profile: { alignItems: 'center', paddingHorizontal: 20 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  name: { fontSize: 24, fontWeight: '700' },
  industry: { fontSize: 15, marginTop: 4 },
  statsRow: { flexDirection: 'row', marginTop: 16, borderRadius: 16, padding: 16, width: '100%', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  stat: { flex: 1, alignItems: 'center', gap: 4 },
  statNumber: { fontSize: 20, fontWeight: '700' },
  statLabel: { fontSize: 12 },
  statDivider: { width: 0.5, alignSelf: 'stretch' },
  content: { padding: 20 },
  card: { padding: 16, marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  description: { fontSize: 14, lineHeight: 22 },
  contactItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  contactText: { fontSize: 14 },
  section: { marginBottom: 16 },
});
