import { useEffect, useState, useRef } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { messages, conversations } from '@social/supabase-client';
import { useAuthStore } from '../../stores/authStore';
import type { Message, Conversation } from '@social/shared';
import { ArrowLeft, Send } from 'lucide-react';
import { format } from 'date-fns';

export function ChatScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { conversationId } = route.params;
  const { user } = useAuthStore();
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
    subscribeToMessages();
    return () => {
      messages.unsubscribeAll();
    };
  }, [conversationId]);

  const loadData = async () => {
    try {
      const conv = await conversations.getById(conversationId);
      setConversation(conv);
      const result = await messages.getByConversation(conversationId);
      setChatMessages(result.items);
    } catch {
      // Handle error
    } finally {
      setIsLoading(false);
    }
  };

  const subscribeToMessages = async () => {
    await messages.subscribe(conversationId, (newMsg) => {
      setChatMessages((prev) => [newMsg, ...prev]);
    });
  };

  const handleSend = async () => {
    if (!newMessage.trim()) return;
    try {
      const sentMessage = await messages.send(conversationId, newMessage);
      setChatMessages((prev) => [sentMessage, ...prev]);
      setNewMessage('');
    } catch {
      // Handle error
    }
  };

  const otherParticipant = conversation?.participants?.find(
    (p) => p.user_id !== user?.id
  )?.user;

  const renderMessage = ({ item }: { item: Message }) => {
    const isOwn = item.sender_id === user?.id;
    return (
      <View style={[styles.messageRow, isOwn && styles.ownMessageRow]}>
        <View style={[styles.messageBubble, isOwn && styles.ownMessage]}>
          {item.content && <Text style={[styles.messageText, isOwn && styles.ownMessageText]}>{item.content}</Text>}
          <Text style={[styles.messageTime, isOwn && styles.ownMessageTime]}>
            {format(new Date(item.created), 'HH:mm')}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft size={24} color="#111827" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{otherParticipant?.name || 'Chat'}</Text>
          <Text style={styles.headerStatus}>En línea</Text>
        </View>
      </View>

      <FlatList
        data={chatMessages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        inverted
        contentContainerStyle={styles.messagesList}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe un mensaje..."
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendButton, !newMessage.trim() && styles.sendButtonDisabled]}
          onPress={handleSend}
          disabled={!newMessage.trim()}
        >
          <Send size={20} color="white" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: 'white',
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    padding: 8,
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  headerStatus: {
    fontSize: 12,
    color: '#10b981',
  },
  messagesList: {
    padding: 16,
    gap: 8,
  },
  messageRow: {
    maxWidth: '80%',
    alignSelf: 'flex-start',
  },
  ownMessageRow: {
    alignSelf: 'flex-end',
  },
  messageBubble: {
    backgroundColor: '#e5e7eb',
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  ownMessage: {
    backgroundColor: '#3b82f6',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 16,
    color: '#111827',
  },
  ownMessageText: {
    color: 'white',
  },
  messageTime: {
    fontSize: 11,
    color: '#9ca3af',
    marginTop: 4,
  },
  ownMessageTime: {
    color: 'rgba(255,255,255,0.7)',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 16,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
});
