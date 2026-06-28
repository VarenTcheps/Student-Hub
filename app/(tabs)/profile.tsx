import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { Avatar, Badge, Card, Rating } from '../../components/ui';
import { STUDENTS } from '../../mocks/students';
import { Layout } from '../../constants/layout';

const MOCK_USER = STUDENTS[0];

const menuItems = [
  { icon: 'settings-outline', label: 'Settings', route: null },
  { icon: 'help-circle-outline', label: 'Help & Support', route: null },
  { icon: 'information-circle-outline', label: 'About', route: null },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const user = MOCK_USER;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 40 }}>
      <View style={styles.header}>
        <Avatar source={user.photo} size="xl" />
        <Text style={[styles.name, { color: colors.text }]}>{user.name}</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {user.university} • {user.year}
        </Text>
        <Text style={[styles.major, { color: colors.accent }]}>{user.major}</Text>
      </View>

      <View style={[styles.statsRow, { backgroundColor: colors.surface }]}>
        <View style={styles.statItem}>
          <Rating rating={user.rating} size="sm" showValue />
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Rating</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.text }]}>{user.completedJobs}</Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Jobs Done</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.text }]}>{user.reviews.length}</Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Reviews</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Card style={styles.infoCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
          <Text style={[styles.bio, { color: colors.textSecondary }]}>{user.bio}</Text>

          <Text style={[styles.subSectionTitle, { color: colors.text }]}>Skills</Text>
          <View style={styles.badgesRow}>
            {user.skills.map((skill, i) => (
              <Badge key={i} label={skill} variant="primary" />
            ))}
          </View>

          <Text style={[styles.subSectionTitle, { color: colors.text }]}>Languages</Text>
          <Text style={[styles.bio, { color: colors.textSecondary }]}>{user.languages.join(', ')}</Text>

          <Text style={[styles.subSectionTitle, { color: colors.text }]}>Hourly Rate</Text>
          <Text style={[styles.rate, { color: colors.primary }]}>${user.hourlyRate}/hr</Text>

          <Text style={[styles.subSectionTitle, { color: colors.text }]}>Availability</Text>
          <View style={styles.badgesRow}>
            {user.availability.map((a, i) => (
              <Badge key={i} label={a} variant="success" />
            ))}
          </View>
        </Card>
      </View>

      <View style={styles.section}>
        <Card style={styles.infoCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Experience</Text>
          {user.experience.map((exp, i) => (
            <View key={exp.id} style={[styles.experienceItem, i < user.experience.length - 1 && { borderBottomWidth: 0.5, borderBottomColor: colors.border }]}>
              <Text style={[styles.expTitle, { color: colors.text }]}>{exp.title}</Text>
              <Text style={[styles.expCompany, { color: colors.textSecondary }]}>{exp.company}</Text>
              <Text style={[styles.expDate, { color: colors.textTertiary }]}>
                {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
              </Text>
              <Text style={[styles.expDesc, { color: colors.textSecondary }]}>{exp.description}</Text>
            </View>
          ))}
        </Card>
      </View>

      {user.portfolio.length > 0 && (
        <View style={styles.section}>
          <Card style={styles.infoCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Portfolio</Text>
            <View style={styles.portfolioGrid}>
              {user.portfolio.map((url, i) => (
                <Image key={i} source={{ uri: url }} style={styles.portfolioImage} />
              ))}
            </View>
          </Card>
        </View>
      )}

      {user.certificates.length > 0 && (
        <View style={styles.section}>
          <Card style={styles.infoCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Certificates</Text>
            {user.certificates.map((cert, i) => (
              <View key={i} style={styles.certItem}>
                <Ionicons name="ribbon" size={18} color={colors.accent} />
                <Text style={[styles.certText, { color: colors.text }]}>{cert}</Text>
              </View>
            ))}
          </Card>
        </View>
      )}

      <View style={styles.section}>
        <Card style={styles.infoCard}>
          {menuItems.map((item, i) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.menuItem, i < menuItems.length - 1 && { borderBottomWidth: 0.5, borderBottomColor: colors.border }]}
              onPress={() => {}}
            >
              <View style={styles.menuItemLeft}>
                <Ionicons name={item.icon as any} size={22} color={colors.textSecondary} />
                <Text style={[styles.menuItemLabel, { color: colors.text }]}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
            </TouchableOpacity>
          ))}
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: 'center', paddingHorizontal: 20, paddingBottom: 20 },
  name: { fontSize: 22, fontWeight: '700', marginTop: 12 },
  subtitle: { fontSize: 15, marginTop: 4 },
  major: { fontSize: 14, fontWeight: '600', marginTop: 2 },
  statsRow: { flexDirection: 'row', marginHorizontal: 20, borderRadius: 16, paddingVertical: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '700' },
  statLabel: { fontSize: 12, marginTop: 2 },
  divider: { width: 0.5, alignSelf: 'stretch' },
  section: { paddingHorizontal: 20, marginTop: 16 },
  infoCard: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  subSectionTitle: { fontSize: 15, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  bio: { fontSize: 14, lineHeight: 22 },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  rate: { fontSize: 20, fontWeight: '700' },
  experienceItem: { paddingVertical: 12 },
  expTitle: { fontSize: 16, fontWeight: '600' },
  expCompany: { fontSize: 14, marginTop: 2 },
  expDate: { fontSize: 12, marginTop: 2 },
  expDesc: { fontSize: 13, marginTop: 4, lineHeight: 20 },
  portfolioGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  portfolioImage: { width: (Layout.window.width - 88) / 3, height: (Layout.window.width - 88) / 3, borderRadius: 12 },
  certItem: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
  certText: { fontSize: 14 },
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuItemLabel: { fontSize: 16 },
});
