import { create } from 'zustand';
import { conversations, messages } from '@social/supabase-client';
import type { Conversation, Message } from '@social/shared';

interface ChatState {
  conversations: Conversation[];
  currentConversation: Conversation | null;
  messages: Message[];
  isLoading: boolean;
  fetchConversations: () => Promise<void>;
  selectConversation: (id: string) => Promise<void>;
  sendMessage: (content: string, media?: File) => Promise<void>;
  loadMessages: (conversationId: string, page?: number) => Promise<void>;
  addMessage: (message: Message) => void;
  setCurrentConversation: (conversation: Conversation | null) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  conversations: [],
  currentConversation: null,
  messages: [],
  isLoading: false,

  fetchConversations: async () => {
    set({ isLoading: true });
    try {
      const convs = await conversations.getAll();
      set({ conversations: convs, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  selectConversation: async (id) => {
    const conv = await conversations.getById(id);
    set({ currentConversation: conv });
    await get().loadMessages(id);
    await messages.markAsRead(id);
  },

  sendMessage: async (content, media) => {
    const { currentConversation } = get();
    if (!currentConversation) return;
    const msg = await messages.send(currentConversation.id, content, media);
    set((state) => ({ messages: [msg, ...state.messages] }));
  },

  loadMessages: async (conversationId, page = 1) => {
    const result = await messages.getByConversation(conversationId, page);
    set((state) => ({
      messages: page === 1 ? result.items : [...state.messages, ...result.items],
    }));
  },

  addMessage: (message) => {
    const { currentConversation } = get();
    if (currentConversation && message.conversation_id === currentConversation.id) {
      set((state) => ({ messages: [message, ...state.messages] }));
    }
  },

  setCurrentConversation: (conversation) => set({ currentConversation: conversation }),
}));
