import { Conversation, Message } from '../types';

const sampleTexts = [
  'Hi! I saw your job posting and I\'m interested.',
  'Great, when can you start?',
  'I\'m available this weekend. Does Saturday work?',
  'Perfect! Saturday at 10am sounds good.',
  'Could you share more details about the job?',
  'Sure! It\'s a 2-bedroom apartment cleaning.',
  'I have experience with that. My rate is $25/hour.',
  'That works for me. Can you bring your own supplies?',
  'Yes, I have all the necessary equipment.',
  'Excellent! Looking forward to working with you.',
  'Is the job still available?',
  'Yes, it is! Are you interested?',
  'Definitely! When would you like me to start?',
  'How about tomorrow afternoon?',
  'Perfect, I\'ll be there at 2pm.',
  'Thank you for the opportunity!',
  'The job went really well. Thank you!',
  'Would you like to book me again?',
  'Absolutely! You did a great job.',
  'I\'m available next week too if you need help.',
];

const conversationPartners = [
  { id: 's1', name: 'Alex Morgan', photo: 'https://i.pravatar.cc/150?u=student1' },
  { id: 'c1', name: 'CleanPro Services', photo: 'https://i.pravatar.cc/150?u=company1' },
  { id: 's2', name: 'Jordan Riley', photo: 'https://i.pravatar.cc/150?u=student2' },
  { id: 'c2', name: 'GreenLeaf Gardens', photo: 'https://i.pravatar.cc/150?u=company2' },
  { id: 's3', name: 'Casey Parker', photo: 'https://i.pravatar.cc/150?u=student3' },
  { id: 'c3', name: 'PetCare Plus', photo: 'https://i.pravatar.cc/150?u=company3' },
  { id: 's4', name: 'Riley Quinn', photo: 'https://i.pravatar.cc/150?u=student4' },
  { id: 'c4', name: 'TutorMatch', photo: 'https://i.pravatar.cc/150?u=company4' },
  { id: 's5', name: 'Avery Brooks', photo: 'https://i.pravatar.cc/150?u=student5' },
  { id: 'c5', name: 'QuickDelivery Co.', photo: 'https://i.pravatar.cc/150?u=company5' },
];

function generateMessages(partnerId: string, count: number): Message[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `msg_${partnerId}_${i}`,
    conversationId: `conv_${partnerId}`,
    senderId: i % 2 === 0 ? 'me' : partnerId,
    text: sampleTexts[i % sampleTexts.length],
    timestamp: new Date(Date.now() - (count - i) * 3600000).toISOString(),
    type: 'text' as const,
  }));
}

export const CONVERSATIONS: Conversation[] = conversationPartners.map((partner, i) => {
  const messages = generateMessages(partner.id, Math.floor(Math.random() * 5) + 3);
  const lastMsg = messages[messages.length - 1];
  return {
    id: `conv_${partner.id}`,
    participants: [
      { id: 'me', name: 'You', photo: 'https://i.pravatar.cc/150?u=me' },
      { id: partner.id, name: partner.name, photo: partner.photo },
    ],
    lastMessage: lastMsg,
    unreadCount: Math.floor(Math.random() * 4),
    isTyping: false,
  };
});

export function getMessages(conversationId: string): Message[] {
  const conv = CONVERSATIONS.find(c => c.id === conversationId);
  if (!conv) return [];
  const partnerId = conv.participants.find(p => p.id !== 'me')?.id || '';
  return generateMessages(partnerId, 8);
}
