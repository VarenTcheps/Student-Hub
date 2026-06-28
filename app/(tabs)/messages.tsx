import { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { format, isToday, isYesterday } from 'date-fns';
import { services } from '../../services/api';
import { useTheme } from '../../hooks/useTheme';
import { Avatar, SearchBar, EmptyState, LoadingSkeleton } from '../../components/ui';
import { Conversation } from '../../types';

function formatMessageTime(dateStr: string): string {
  const date = new Date(dateStr);
  if (isToday(date)) return format(date, 'h:mm a');
  if (isYesterday(date)) return 'Yesterday';
  return format(date, 'M/d/yy');
}

export default function MessagesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const [search, setSearch] = useState('');

  const { data: conversations, isLoading, refetch } = useQuery({
    queryKey: ['conversations'],
    queryFn: () => services.messaging.getConversations(),
  });

  const filtered = conversations?.filter(c =>
    c.participants.some(p => p.name.toLowerCase().includes(search.toLowerCase()))
  ) || [];

  const renderConversation = useCallback(({ item }: { item: Conversation }) => {
    const other = item.participants.find(p => p.id !== 'me') || item.participants[0];
    return (
      <TouchableOpacity
        style={[styles.conversation, { borderBottomColor: colors.border }]}
        onPress={() => router.push(`/chat/${item.id}`)}
        accessibilityLabel={`Conversation with ${other.name}`}
        accessibilityRole="button"
      >
        <Avatar source={other.photo} size="lg" />
        <View style={styles.conversationContent}>
          <View style={styles.conversationHeader}>
            <Text style={[styles.conversationName, { color: colors.text }]} numberOfLines={1}>
              {other.name}
            </Text>
            <Text style={[styles.conversationTime, { color: colors.textTertiary }]}>
              {formatMessageTime(item.lastMessage.timestamp)}
            </Text>
          </View>
          <View style={styles.conversationPreview}>
            <Text style={[styles.lastMessage, { color: colors.textSecondary }]} numberOfLines={1}>
              {item.lastMessage.type === 'system' ? item.lastMessage.text : item.lastMessage.text}
            </Text>
            {item.unreadCount > 0 && (
              <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.unreadCount}>{item.unreadCount}</Text>
              </View>
            )}
          </View>
          {item.isTyping && (
            <Text style={[styles.typingIndicator, { color: colors.secondary }]}>Typing...</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  }, [colors, router]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Messages</Text>
      </View>

      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search conversations..."
        style={styles.searchBar}
      />

      {isLoading ? (
        <LoadingSkeleton variant="list" count={8} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon="chatbubbles-outline"
          title="No Messages"
          description="Start a conversation by applying for a job"
        />
      ) : (
        <FlashList
          data={filtered}
          renderItem={renderConversation}
          estimatedItemSize={76}
          refreshControl={<RefreshControl refreshing={false} onRefresh={refetch} />}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingVertical: 12 },
  title: { fontSize: 28, fontWeight: '700' },
  searchBar: { marginHorizontal: 16, marginBottom: 8 },
  list: { paddingBottom: 16 },
  conversation: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5 },
  conversationContent: { flex: 1, marginLeft: 12 },
  conversationHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  conversationName: { fontSize: 16, fontWeight: '600', flex: 1 },
  conversationTime: { fontSize: 12, marginLeft: 8 },
  conversationPreview: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  lastMessage: { fontSize: 14, flex: 1, lineHeight: 20 },
  unreadBadge: { minWidth: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 6, marginLeft: 8 },
  unreadCount: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  typingIndicator: { fontSize: 13, fontStyle: 'italic', marginTop: 2 },
});
