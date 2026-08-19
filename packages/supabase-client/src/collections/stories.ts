import { supabase } from '../client';
import type { Story } from '@social/shared';

export const stories = {
  async getFeed() {
    const { data, error } = await supabase
      .from('stories')
      .select('*, profiles!stories_user_id_fkey(*)')
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data || []) as Story[];
  },

  async getByUser(userId: string) {
    const { data, error } = await supabase
      .from('stories')
      .select('*')
      .eq('user_id', userId)
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data || []) as Story[];
  },

  async create(data: { media_url: string; media_type: 'image' | 'video'; caption?: string }) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    const { data: story, error } = await supabase
      .from('stories')
      .insert({
        user_id: user.id,
        media_url: data.media_url,
        media_type: data.media_type,
        caption: data.caption || null,
        expires_at: expiresAt,
      })
      .select('*, profiles!stories_user_id_fkey(*)')
      .single();
    if (error) throw error;
    return story as Story;
  },

  async view(storyId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data: existing } = await supabase
      .from('story_views')
      .select('id')
      .eq('story_id', storyId)
      .eq('user_id', user.id)
      .maybeSingle();
    if (!existing) {
      await supabase.from('story_views').insert({
        story_id: storyId,
        user_id: user.id,
      });
      await supabase.rpc('increment_views_count', { story_id_input: storyId });
    }
  },

  async delete(storyId: string) {
    const { error } = await supabase.from('stories').delete().eq('id', storyId);
    if (error) throw error;
  },
};
