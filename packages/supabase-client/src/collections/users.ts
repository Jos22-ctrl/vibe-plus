import { supabase } from '../client';
import type { Profile } from '@social/shared';

export const users = {
  async getByUsername(username: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .single();
    if (error) return undefined;
    return data as Profile;
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', id)
      .single();
    if (error) throw error;
    return data as Profile;
  },

  async update(userId: string, data: Partial<Profile>) {
    const { data: profile, error } = await supabase
      .from('profiles')
      .update(data)
      .eq('user_id', userId)
      .select()
      .single();
    if (error) throw error;
    return profile as Profile;
  },

  async updateAvatar(userId: string, file: File) {
    const filePath = `avatars/${userId}/${Date.now()}-${file.name}`;
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file);
    if (uploadError) throw uploadError;
    const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(filePath);
    const { data: profile, error } = await supabase
      .from('profiles')
      .update({ avatar_url: urlData.publicUrl })
      .eq('user_id', userId)
      .select()
      .single();
    if (error) throw error;
    return profile as Profile;
  },

  async search(query: string, page = 0) {
    const { data, error, count } = await supabase
      .from('profiles')
      .select('*', { count: 'exact' })
      .or(`name.ilike.%${query}%,username.ilike.%${query}%`)
      .range(page * 20, (page + 1) * 20 - 1);
    if (error) throw error;
    return { items: (data || []) as Profile[], totalItems: count || 0 };
  },

  async getFollowers(userId: string, page = 0) {
    const { data, error } = await supabase
      .from('follows')
      .select('*, profiles!follows_follower_id_fkey(*)')
      .eq('following_id', userId)
      .range(page * 50, (page + 1) * 50 - 1);
    if (error) throw error;
    return data || [];
  },

  async getFollowing(userId: string, page = 0) {
    const { data, error } = await supabase
      .from('follows')
      .select('*, profiles!follows_following_id_fkey(*)')
      .eq('follower_id', userId)
      .range(page * 50, (page + 1) * 50 - 1);
    if (error) throw error;
    return data || [];
  },

  async follow(followingId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { error } = await supabase
      .from('follows')
      .insert({ follower_id: user.id, following_id: followingId });
    if (error) throw error;
  },

  async unfollow(followingId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { error } = await supabase
      .from('follows')
      .delete()
      .eq('follower_id', user.id)
      .eq('following_id', followingId);
    if (error) throw error;
  },

  async isFollowing(followingId: string): Promise<boolean> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;
    const { data, error } = await supabase
      .from('follows')
      .select('id')
      .eq('follower_id', user.id)
      .eq('following_id', followingId)
      .maybeSingle();
    return !!data;
  },
};
