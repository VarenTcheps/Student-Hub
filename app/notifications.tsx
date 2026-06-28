import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useTheme';
import { useNotificationStore } from '../store';
import { EmptyState } from '../components/ui';
import { formatDate } from '../utils/format';
import { Notification } from '../types';

const notificationIcons: Record<string, string> = {
  job_accepted: 'checkmark-circle',
  new_message: 'chatbubble',
  nearby_job: 'location',
  payment_completed: 'cash',
  job_reminder: 'alarm',
  review_request: 'star',
};

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { notifications, markAsRead, markAllAsRead } = useNotificationStore();

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[styles.notification, { backgroundColor: item.read ? 'transparent' : colors.primaryLight + '40', borderBottomColor: colors.border }]}
      onPress={() => markAsRead(item.id)}
    >
      <View style={[styles.iconBg, { backgroundColor: colors.primaryLight }]}>
        <Ionicons name={(notificationIcons[item.type] || 'notifications') as any} size={22} color={colors.primary} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text, fontWeight: item.read ? '400' : '600' }]}>{item.title}</Text>
        <Text style={[styles.body, { color: colors.textSecondary }]} numberOfLines={2}>{item.body}</Text>
        <Text style={[styles.time, { color: colors.textTertiary }]}>{formatDate(item.createdAt)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Notifications</Text>
        <TouchableOpacity onPress={markAllAsRead}>
          <Text style={[styles.markAll, { color: colors.primary }]}>Mark All Read</Text>
        </TouchableOpacity>
      </View>

      {notifications.length === 0 ? (
        <EmptyState icon="notifications-outline" title="No Notifications" description="You're all caught up!" />
      ) : (
        <FlatList data={notifications} renderItem={renderNotification} keyExtractor={item => item.id} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  markAll: { fontSize: 14, fontWeight: '600' },
  notification: { flexDirection: 'row', padding: 16, borderBottomWidth: 0.5 },
  iconBg: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  content: { flex: 1, marginLeft: 12 },
  body: { fontSize: 14, marginTop: 2, lineHeight: 20 },
  time: { fontSize: 12, marginTop: 4 },
});
