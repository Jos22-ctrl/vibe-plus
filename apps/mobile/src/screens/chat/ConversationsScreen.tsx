import { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { conversations } from '@social/supabase-client';
import { useAuthStore } from '../../stores/authStore';
import type { Conversation } from '@social/shared';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

export function ConversationsScreen() {
  const [convs, setConvs] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigation = useNavigation<any>();
  const { user } = useAuthStore();

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      const result = await conversations.getAll();
      setConvs(result);
    } catch {
      // Handle error
    } finally {
      setIsLoading(false);
    }
  };

  const renderConversation = ({ item }: { item: Conversation }) => {
    const otherParticipant = item.participants?.find((p) => p.user_id !== user?.id)?.user;
    
    return (
      <TouchableOpacity
        style={styles.convCard}
        onPress={() => navigation.navigate('ChatConversation', { conversationId: item.id })}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {otherParticipant?.name?.charAt(0) || item.name?.charAt(0) || 'C'}
          </Text>
        </View>
        <View style={styles.convInfo}>
          <View style={styles.convHeader}>
            <Text style={styles.convName} numberOfLines={1}>
              {otherParticipant?.name || item.name || 'Conversación'}
            </Text>
            {item.last_message_at && (
              <Text style={styles.convTime}>
                {formatDistanceToNow(new Date(item.last_message_at), {
                  addSuffix: true,
                  locale: es,
                })}
              </Text>
            )}
          </View>
          <Text style={styles.convMessage} numberOfLines={1}>
            {item.last_message_text || 'No hay mensajes'}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mensajes</Text>
      </View>

      {isLoading ? (
        <View style={styles.loading}>
          <Text style={styles.loadingText}>Cargando...</Text>
        </View>
      ) : (
        <FlatList
          data={convs}
          renderItem={renderConversation}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No tienes conversaciones aún</Text>
              <Text style={styles.emptySubtext}>
                Inicia una conversación desde el perfil de un usuario
              </Text>
            </View>
          }
        />
      )}
    </View>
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
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#6b7280',
  },
  list: {
    padding: 16,
    gap: 8,
  },
  convCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontWeight: 'bold',
  },
  convInfo: {
    flex: 1,
  },
  convHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  convName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  convTime: {
    fontSize: 12,
    color: '#6b7280',
  },
  convMessage: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  empty: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 8,
    textAlign: 'center',
  },
});
