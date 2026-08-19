import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Image } from 'lucide-react';
import { useChatStore } from '../stores/chatStore';
import { useAuthStore } from '../stores/authStore';
import { messages, conversations } from '@social/supabase-client';
import { Avatar } from '../components/common/Avatar';
import { format } from 'date-fns';
import type { Message } from '@social/shared';

export function ChatConversationPage() {
  const { conversationId } = useParams<{ conversationId: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { currentConversation, selectConversation } = useChatStore();
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (conversationId) {
      loadConversation();
      subscribeToMessages();
    }
    return () => {
      messages.unsubscribeAll();
    };
  }, [conversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const loadConversation = async () => {
    if (!conversationId) return;
    setIsLoading(true);
    try {
      await selectConversation(conversationId);
      const result = await messages.getByConversation(conversationId);
      setChatMessages(result.items);
    } catch {
      // Handle error
    } finally {
      setIsLoading(false);
    }
  };

  const subscribeToMessages = async () => {
    if (!conversationId) return;
    await messages.subscribe(conversationId, (newMsg) => {
      setChatMessages((prev) => [newMsg, ...prev]);
    });
  };

  const handleSend = async () => {
    if (!newMessage.trim() || !conversationId) return;
    try {
      const sentMessage = await messages.send(conversationId, newMessage);
      setChatMessages((prev) => [sentMessage, ...prev]);
      setNewMessage('');
    } catch {
      // Handle error
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const otherParticipant = currentConversation?.participants?.find(
    (p) => p.user_id !== user?.id
  )?.user;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => navigate('/chat')}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <Avatar
          src={otherParticipant?.avatar}
          name={otherParticipant?.name || 'Chat'}
          size="sm"
        />
        <div>
          <h2 className="font-semibold">{otherParticipant?.name || 'Conversación'}</h2>
          <p className="text-xs text-gray-500">En línea</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.map((msg) => {
          const isOwn = msg.sender_id === user?.id;
          return (
            <div
              key={msg.id}
              className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs sm:max-w-md rounded-2xl px-4 py-2 ${
                  isOwn
                    ? 'bg-primary-500 text-white rounded-br-md'
                    : 'bg-gray-200 dark:bg-gray-700 rounded-bl-md'
                }`}
              >
                {msg.content && <p>{msg.content}</p>}
                <p className={`text-xs mt-1 ${isOwn ? 'text-primary-100' : 'text-gray-500'}`}>
                  {format(new Date(msg.created), 'HH:mm')}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-gray-500">
            <Image className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe un mensaje..."
            className="flex-1 input-field"
          />
          <button
            onClick={handleSend}
            disabled={!newMessage.trim()}
            className="p-2 bg-primary-500 text-white rounded-full hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
