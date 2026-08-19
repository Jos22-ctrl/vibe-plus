import { supabase } from './client';
import type { Profile } from '@social/shared';

export const auth = {
  async login(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    const profile = await this.getProfile(data.user.id);
    return profile;
  },

  async register(data: { email: string; password: string; name: string; username: string }) {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });
    if (authError) throw authError;
    if (!authData.user) throw new Error('No user created');

    const { error: profileError } = await supabase.from('profiles').insert({
      user_id: authData.user.id,
      name: data.name,
      username: data.username,
    });
    if (profileError) throw profileError;

    const profile = await this.getProfile(authData.user.id);
    return profile;
  },

  async logout() {
    await supabase.auth.signOut();
  },

  async getProfile(userId: string): Promise<Profile> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .single();
    if (error) throw error;
    return data as Profile;
  },

  getCurrentUser() {
    return supabase.auth.getUser();
  },

  isAuthenticated() {
    return supabase.auth.getSession();
  },

  onAuthChange(callback: (session: any) => void) {
    return supabase.auth.onAuthStateChange((_event, session) => {
      callback(session);
    });
  },

  async forgotPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw error;
  },
};
