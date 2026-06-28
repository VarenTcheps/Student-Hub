import { Message, Conversation } from '../../../types';
import { CONVERSATIONS, getMessages } from '../../../mocks/messages';

export interface MessagingService {
  getConversations(): Promise<Conversation[]>;
  getMessages(conversationId: string): Promise<Message[]>;
  sendMessage(conversationId: string, text: string): Promise<Message>;
  createConversation(participantId: string): Promise<Conversation>;
}

export class MockMessagingService implements MessagingService {
  async getConversations() {
    return [...CONVERSATIONS].sort((a, b) =>
      new Date(b.lastMessage.timestamp).getTime() - new Date(a.lastMessage.timestamp).getTime()
    );
  }

  async getMessages(conversationId: string) {
    return getMessages(conversationId);
  }

  async sendMessage(conversationId: string, text: string) {
    const msg: Message = {
      id: `msg_${Date.now()}`,
      conversationId,
      senderId: 'me',
      text,
      timestamp: new Date().toISOString(),
      type: 'text',
    };
    return msg;
  }

  async createConversation(participantId: string) {
    const conv: Conversation = {
      id: `conv_${Date.now()}`,
      participants: [
        { id: 'me', name: 'You', photo: 'https://i.pravatar.cc/150?u=me' },
        { id: participantId, name: 'User', photo: 'https://i.pravatar.cc/150?u=user' },
      ],
      lastMessage: {
        id: 'welcome',
        conversationId: '',
        senderId: 'system',
        text: 'Conversation started',
        timestamp: new Date().toISOString(),
        type: 'system',
      },
      unreadCount: 0,
    };
    return conv;
  }
}
