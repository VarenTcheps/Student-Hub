import { useState, useCallback, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { Avatar } from '../../components/ui';
import { CONVERSATIONS } from '../../mocks/messages';
import { Message } from '../../types';

const MOCK_MESSAGES: Message[] = [
  { id: '1', conversationId: '', senderId: 'them', text: 'Hi there! I saw your profile and I think you would be a great fit for the job.', timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), type: 'text' },
  { id: '2', conversationId: '', senderId: 'me', text: 'Thanks! I\'m very interested. Can you tell me more about the position?', timestamp: new Date(Date.now() - 3600000 * 1.5).toISOString(), type: 'text' },
  { id: '3', conversationId: '', senderId: 'them', text: 'Sure! We need help with house cleaning twice a week. It\'s a 3-bedroom house in Palo Alto.', timestamp: new Date(Date.now() - 3600000 * 1).toISOString(), type: 'text' },
  { id: '4', conversationId: '', senderId: 'me', text: 'That sounds perfect. I have experience with house cleaning and I can start next week.', timestamp: new Date(Date.now() - 3600000 * 0.5).toISOString(), type: 'text' },
  { id: '5', conversationId: '', senderId: 'them', text: 'Great! Let me know your rates and availability.', timestamp: new Date(Date.now() - 3600000 * 0.25).toISOString(), type: 'text' },
];

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const conversation = CONVERSATIONS.find(c => c.id === id);
  const otherPerson = conversation?.participants.find(p => p.id !== 'me') || { name: 'User', photo: 'https://i.pravatar.cc/150?u=user' };

  const handleSend = useCallback(() => {
    if (!inputText.trim()) return;
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      conversationId: id || '',
      senderId: 'me',
      text: inputText.trim(),
      timestamp: new Date().toISOString(),
      type: 'text',
    };
    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  }, [inputText, id]);

  const renderMessage = useCallback(({ item }: { item: Message }) => {
    const isMe = item.senderId === 'me';
    return (
      <View style={[styles.messageRow, isMe ? styles.messageRowMe : styles.messageRowOther]}>
        <View style={[
          styles.messageBubble,
          { backgroundColor: isMe ? colors.primary : (isDark ? colors.surfaceSecondary : '#F1F5F9') },
          isMe ? styles.messageBubbleMe : styles.messageBubbleOther,
        ]}>
          <Text style={[styles.messageText, { color: isMe ? '#FFFFFF' : colors.text }]}>{item.text}</Text>
          <Text style={[styles.messageTime, { color: isMe ? 'rgba(255,255,255,0.7)' : colors.textTertiary }]}>
            {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      </View>
    );
  }, [colors, isDark]);

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border, paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton} accessibilityLabel="Go back">
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Avatar source={otherPerson.photo} size="md" />
        <View style={styles.headerInfo}>
          <Text style={[styles.headerName, { color: colors.text }]}>{otherPerson.name}</Text>
          <Text style={[styles.headerStatus, { color: colors.success }]}>Online</Text>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messagesList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
      />

      <View style={[styles.inputBar, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <TouchableOpacity style={styles.attachBtn}>
          <Ionicons name="add-circle-outline" size={24} color={colors.textSecondary} />
        </TouchableOpacity>
        <TextInput
          style={[styles.textInput, { backgroundColor: isDark ? colors.surfaceSecondary : '#F1F5F9', color: colors.text, borderColor: colors.border }]}
          placeholder="Type a message..."
          placeholderTextColor={colors.textTertiary}
          value={inputText}
          onChangeText={setInputText}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          onPress={handleSend}
          style={[styles.sendButton, { backgroundColor: inputText.trim() ? colors.primary : colors.textTertiary }]}
          disabled={!inputText.trim()}
          accessibilityLabel="Send message"
        >
          <Ionicons name="send" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingBottom: 12, borderBottomWidth: 0.5 },
  backButton: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  headerInfo: { marginLeft: 10 },
  headerName: { fontSize: 16, fontWeight: '600' },
  headerStatus: { fontSize: 12, marginTop: 1 },
  messagesList: { padding: 16, paddingBottom: 8 },
  messageRow: { marginBottom: 12, flexDirection: 'row' },
  messageRowMe: { justifyContent: 'flex-end' },
  messageRowOther: { justifyContent: 'flex-start' },
  messageBubble: { maxWidth: '80%', borderRadius: 18, paddingHorizontal: 16, paddingVertical: 10 },
  messageBubbleMe: { borderBottomRightRadius: 4 },
  messageBubbleOther: { borderBottomLeftRadius: 4 },
  messageText: { fontSize: 15, lineHeight: 20 },
  messageTime: { fontSize: 11, marginTop: 4, alignSelf: 'flex-end' },
  inputBar: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 12, paddingVertical: 8, borderTopWidth: 0.5, paddingBottom: Platform.OS === 'ios' ? 28 : 12 },
  attachBtn: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  textInput: { flex: 1, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 15, maxHeight: 100, borderWidth: 0.5 },
  sendButton: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
});
