import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { useChatStore } from '../stores/chatStore';
import { Avatar } from '../components/common/Avatar';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

export function ChatPage() {
  const { conversations, fetchConversations, isLoading } = useChatStore();

  useEffect(() => {
    fetchConversations();
  }, []);

  return (
    <AppShell>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Mensajes</h1>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        ) : conversations.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-500">No tienes conversaciones aún</p>
            <p className="text-sm text-gray-400 mt-2">
              Inicia una conversación desde el perfil de un usuario
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {conversations.map((conv) => (
              <Link
                key={conv.id}
                to={`/chat/${conv.id}`}
                className="card flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <Avatar
                  src={conv.avatar}
                  name={conv.name || 'Chat'}
                  size="lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold truncate">{conv.name || 'Conversación'}</h3>
                    {conv.last_message_at && (
                      <span className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(conv.last_message_at), {
                          addSuffix: true,
                          locale: es,
                        })}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 truncate">
                    {conv.last_message_text || 'No hay mensajes'}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
