import { supabase } from '../client';
import type { Conversation, Message } from '@social/shared';

export const conversations = {
  async getAll() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { data: participations, error: pError } = await supabase
      .from('conversation_participants')
      .select('conversation_id')
      .eq('user_id', user.id);
    if (pError) throw pError;
    if (!participations?.length) return [];
    const convIds = participations.map((p) => p.conversation_id);
    const { data, error } = await supabase
      .from('conversations')
      .select('*')
      .in('id', convIds)
      .order('last_message_at', { ascending: false, nullsFirst: false });
    if (error) throw error;
    return (data || []) as Conversation[];
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from('conversations')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;

    const { data: participants } = await supabase
      .from('conversation_participants')
      .select('*, profiles!conversation_participants_user_id_fkey(*)')
      .eq('conversation_id', id);
    return { ...data, participants: participants || [] } as Conversation;
  },

  async create(type: 'direct' | 'group', participantIds: string[], name?: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { data: conv, error } = await supabase
      .from('conversations')
      .insert({ type, name: name || null })
      .select()
      .single();
    if (error) throw error;
    const allParticipants = [user.id, ...participantIds];
    await supabase.from('conversation_participants').insert(
      allParticipants.map((pid) => ({
        conversation_id: conv.id,
        user_id: pid,
        role: pid === user.id ? 'admin' : 'member',
      }))
    );
    return conv as Conversation;
  },

  async findDirectConversation(otherUserId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { data: myParts } = await supabase
      .from('conversation_participants')
      .select('conversation_id')
      .eq('user_id', user.id);
    if (!myParts?.length) return null;
    for (const p of myParts) {
      const { data: otherParts } = await supabase
        .from('conversation_participants')
        .select('id')
        .eq('conversation_id', p.conversation_id)
        .eq('user_id', otherUserId)
        .maybeSingle();
      if (otherParts) return await this.getById(p.conversation_id);
    }
    return null;
  },
};

export const messages = {
  async getByConversation(conversationId: string, page = 0, perPage = 50) {
    const from = page * perPage;
    const to = from + perPage - 1;
    const { data, error, count } = await supabase
      .from('messages')
      .select('*, profiles!messages_sender_id_fkey(*)', { count: 'exact' })
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: false })
      .range(from, to);
    if (error) throw error;
    return { items: (data || []) as Message[], totalItems: count || 0 };
  },

  async send(conversationId: string, content: string, mediaUrl?: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { data: msg, error } = await supabase
      .from('messages')
      .insert({
        conversation_id: conversationId,
        sender_id: user.id,
        content: content || null,
        media_url: mediaUrl || null,
      })
      .select('*, profiles!messages_sender_id_fkey(*)')
      .single();
    if (error) throw error;
    await supabase.from('conversations').update({
      last_message_text: content || 'Media',
      last_message_at: new Date().toISOString(),
      last_message_by: user.id,
    }).eq('id', conversationId);
    return msg as Message;
  },

  async markAsRead(conversationId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase
      .from('conversation_participants')
      .update({ last_read_at: new Date().toISOString() })
      .eq('conversation_id', conversationId)
      .eq('user_id', user.id);
  },

  subscribe(conversationId: string, callback: (message: Message) => void) {
    return supabase
      .channel(`messages:${conversationId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          callback(payload.new as Message);
        }
      )
      .subscribe();
  },

  unsubscribeAll() {
    supabase.removeAllChannels();
  },
};
