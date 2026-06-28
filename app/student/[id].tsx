import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { Avatar, Badge, Card, Rating, Button } from '../../components/ui';
import { getStudentById } from '../../mocks/students';
import { Layout } from '../../constants/layout';

export default function StudentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const student = getStudentById(id!);

  if (!student) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Ionicons name="person-outline" size={48} color={colors.textTertiary} />
        <Text style={{ color: colors.textSecondary, marginTop: 12 }}>Student not found</Text>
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
        <Avatar source={student.photo} size="xl" />
        <Text style={[styles.name, { color: colors.text }]}>{student.name}</Text>
        <Text style={[styles.university, { color: colors.textSecondary }]}>{student.university}</Text>
        <Text style={[styles.major, { color: colors.accent }]}>{student.major} • {student.year}</Text>

        <View style={[styles.statsRow, { backgroundColor: colors.surface }]}>
          <View style={styles.stat}>
            <Rating rating={student.rating} size="sm" showValue />
            <Text style={[styles.statLabel, { color: colors.textTertiary }]}>Rating</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.stat}>
            <Text style={[styles.statNumber, { color: colors.text }]}>{student.completedJobs}</Text>
            <Text style={[styles.statLabel, { color: colors.textTertiary }]}>Jobs</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.stat}>
            <Text style={[styles.statNumber, { color: colors.text }]}>${student.hourlyRate}</Text>
            <Text style={[styles.statLabel, { color: colors.textTertiary }]}>/hr</Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Card style={styles.card}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
          <Text style={[styles.bio, { color: colors.textSecondary }]}>{student.bio}</Text>

          <Text style={[styles.subTitle, { color: colors.text }]}>Skills</Text>
          <View style={styles.badges}>
            {student.skills.map((s, i) => (
              <Badge key={i} label={s} variant="primary" />
            ))}
          </View>

          <Text style={[styles.subTitle, { color: colors.text }]}>Languages</Text>
          <Text style={[styles.bio, { color: colors.textSecondary }]}>{student.languages.join(', ')}</Text>

          <Text style={[styles.subTitle, { color: colors.text }]}>Availability</Text>
          <View style={styles.badges}>
            {student.availability.map((a, i) => (
              <Badge key={i} label={a} variant="success" />
            ))}
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Experience</Text>
          {student.experience.map((exp, i) => (
            <View key={exp.id} style={[styles.expItem, i < student.experience.length - 1 && { borderBottomWidth: 0.5, borderBottomColor: colors.border }]}>
              <Text style={[styles.expTitle, { color: colors.text }]}>{exp.title}</Text>
              <Text style={[styles.expCompany, { color: colors.textSecondary }]}>{exp.company}</Text>
              <Text style={[styles.expDate, { color: colors.textTertiary }]}>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</Text>
              {exp.description ? <Text style={[styles.expDesc, { color: colors.textSecondary }]}>{exp.description}</Text> : null}
            </View>
          ))}
        </Card>

        {student.portfolio.length > 0 && (
          <Card style={styles.card}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Portfolio</Text>
            <View style={styles.portfolioGrid}>
              {student.portfolio.map((url, i) => (
                <Image key={i} source={{ uri: url }} style={styles.portfolioImage} />
              ))}
            </View>
          </Card>
        )}

        {student.reviews.length > 0 && (
          <Card style={styles.card}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Reviews ({student.reviews.length})</Text>
            {student.reviews.slice(0, 3).map((review, i) => (
              <View key={review.id} style={[styles.reviewItem, i < 2 && { borderBottomWidth: 0.5, borderBottomColor: colors.border }]}>
                <View style={styles.reviewHeader}>
                  <Avatar source={review.userPhoto} size="sm" />
                  <View style={styles.reviewInfo}>
                    <Text style={[styles.reviewerName, { color: colors.text }]}>{review.userName}</Text>
                    <Rating rating={review.rating} size="xs" />
                  </View>
                </View>
                <Text style={[styles.reviewText, { color: colors.textSecondary }]}>{review.text}</Text>
              </View>
            ))}
          </Card>
        )}

        <View style={{ paddingHorizontal: 4, marginBottom: 32, gap: 12 }}>
          <Button title={`Contact ${student.name.split(' ')[0]}`} onPress={() => router.push(`/chat/${student.id}`)} variant="primary" fullWidth size="lg" />
          <Button title={`Hire at $${student.hourlyRate}/hr`} onPress={() => router.push(`/chat/${student.id}`)} variant="secondary" fullWidth size="lg" />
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
  name: { fontSize: 24, fontWeight: '700', marginTop: 12 },
  university: { fontSize: 15, marginTop: 4 },
  major: { fontSize: 14, fontWeight: '600', marginTop: 2 },
  statsRow: { flexDirection: 'row', marginTop: 16, borderRadius: 16, padding: 16, width: '100%', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  stat: { flex: 1, alignItems: 'center', gap: 4 },
  statNumber: { fontSize: 20, fontWeight: '700' },
  statLabel: { fontSize: 12 },
  statDivider: { width: 0.5, alignSelf: 'stretch' },
  content: { padding: 20 },
  card: { padding: 16, marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  subTitle: { fontSize: 15, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  bio: { fontSize: 14, lineHeight: 22 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  expItem: { paddingVertical: 12 },
  expTitle: { fontSize: 16, fontWeight: '600' },
  expCompany: { fontSize: 14, marginTop: 2 },
  expDate: { fontSize: 12, marginTop: 2 },
  expDesc: { fontSize: 13, marginTop: 4, lineHeight: 20 },
  portfolioGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  portfolioImage: { width: (Layout.window.width - 88) / 3, height: (Layout.window.width - 88) / 3, borderRadius: 12 },
  reviewItem: { paddingVertical: 12 },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  reviewInfo: { gap: 2 },
  reviewerName: { fontSize: 14, fontWeight: '600' },
  reviewText: { fontSize: 13, marginTop: 8, lineHeight: 20 },
});
