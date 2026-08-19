import { supabase } from '../client';
import type { Post, Comment } from '@social/shared';

export const posts = {
  async getFeed(page = 0, perPage = 20) {
    const { data, error, count } = await supabase
      .from('posts')
      .select('*, profiles!posts_user_id_fkey(*)', { count: 'exact' })
      .eq('visibility', 'public')
      .order('created_at', { ascending: false })
      .range(page * perPage, (page + 1) * perPage - 1);
    if (error) throw error;
    return { items: (data || []) as Post[], totalItems: count || 0 };
  },

  async getByUser(userId: string, page = 0, perPage = 20) {
    const { data, error, count } = await supabase
      .from('posts')
      .select('*, profiles!posts_user_id_fkey(*)', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(page * perPage, (page + 1) * perPage - 1);
    if (error) throw error;
    return { items: (data || []) as Post[], totalItems: count || 0 };
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from('posts')
      .select('*, profiles!posts_user_id_fkey(*)')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data as Post;
  },

  async create(data: { content?: string; visibility: string }, mediaUrls: string[] = []) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { data: post, error } = await supabase
      .from('posts')
      .insert({
        user_id: user.id,
        content: data.content || null,
        visibility: data.visibility as any,
        media_urls: mediaUrls,
      })
      .select('*, profiles!posts_user_id_fkey(*)')
      .single();
    if (error) throw error;
    return post as Post;
  },

  async update(id: string, data: { content?: string; visibility?: string }) {
    const { data: post, error } = await supabase
      .from('posts')
      .update(data)
      .eq('id', id)
      .select('*, profiles!posts_user_id_fkey(*)')
      .single();
    if (error) throw error;
    return post as Post;
  },

  async delete(id: string) {
    const { error } = await supabase.from('posts').delete().eq('id', id);
    if (error) throw error;
  },

  async like(postId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { error } = await supabase.from('likes').insert({ user_id: user.id, post_id: postId });
    if (error) throw error;
    await supabase.rpc('increment_likes_count', { post_id_input: postId });
  },

  async unlike(postId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { error } = await supabase
      .from('likes')
      .delete()
      .eq('user_id', user.id)
      .eq('post_id', postId);
    if (error) throw error;
    await supabase.rpc('decrement_likes_count', { post_id_input: postId });
  },

  async addComment(postId: string, content: string, parentId?: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { data: comment, error } = await supabase
      .from('comments')
      .insert({
        post_id: postId,
        user_id: user.id,
        content,
        parent_id: parentId || null,
      })
      .select('*, profiles!comments_user_id_fkey(*)')
      .single();
    if (error) throw error;
    await supabase.rpc('increment_comments_count', { post_id_input: postId });
    return comment as Comment;
  },

  async getComments(postId: string, page = 0) {
    const { data, error } = await supabase
      .from('comments')
      .select('*, profiles!comments_user_id_fkey(*)')
      .eq('post_id', postId)
      .is('parent_id', null)
      .order('created_at', { ascending: false })
      .range(page * 50, (page + 1) * 50 - 1);
    if (error) throw error;
    return (data || []) as Comment[];
  },

  async search(query: string, page = 0) {
    const { data, error, count } = await supabase
      .from('posts')
      .select('*, profiles!posts_user_id_fkey(*)', { count: 'exact' })
      .ilike('content', `%${query}%`)
      .order('created_at', { ascending: false })
      .range(page * 20, (page + 1) * 20 - 1);
    if (error) throw error;
    return { items: (data || []) as Post[], totalItems: count || 0 };
  },
};
