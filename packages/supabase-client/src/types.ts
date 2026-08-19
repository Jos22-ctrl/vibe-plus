export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          username: string;
          avatar_url: string | null;
          bio: string | null;
          website: string | null;
          is_private: boolean;
          is_verified: boolean;
          last_active: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          username: string;
          avatar_url?: string | null;
          bio?: string | null;
          website?: string | null;
          is_private?: boolean;
          is_verified?: boolean;
          last_active?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          username?: string;
          avatar_url?: string | null;
          bio?: string | null;
          website?: string | null;
          is_private?: boolean;
          is_verified?: boolean;
          last_active?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      posts: {
        Row: {
          id: string;
          user_id: string;
          content: string | null;
          media_urls: string[];
          media_type: 'image' | 'video' | 'gallery' | 'text';
          visibility: 'public' | 'followers' | 'private';
          likes_count: number;
          comments_count: number;
          shares_count: number;
          is_pinned: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          content?: string | null;
          media_urls?: string[];
          media_type?: 'image' | 'video' | 'gallery' | 'text';
          visibility?: 'public' | 'followers' | 'private';
          likes_count?: number;
          comments_count?: number;
          shares_count?: number;
          is_pinned?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          content?: string | null;
          media_urls?: string[];
          media_type?: 'image' | 'video' | 'gallery' | 'text';
          visibility?: 'public' | 'followers' | 'private';
          likes_count?: number;
          comments_count?: number;
          shares_count?: number;
          is_pinned?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      comments: {
        Row: {
          id: string;
          post_id: string;
          user_id: string;
          parent_id: string | null;
          content: string;
          likes_count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          post_id: string;
          user_id: string;
          parent_id?: string | null;
          content: string;
          likes_count?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          post_id?: string;
          user_id?: string;
          parent_id?: string | null;
          content?: string;
          likes_count?: number;
          created_at?: string;
        };
      };
      likes: {
        Row: {
          id: string;
          user_id: string;
          post_id: string | null;
          comment_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          post_id?: string | null;
          comment_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          post_id?: string | null;
          comment_id?: string | null;
          created_at?: string;
        };
      };
      follows: {
        Row: {
          id: string;
          follower_id: string;
          following_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          follower_id: string;
          following_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          follower_id?: string;
          following_id?: string;
          created_at?: string;
        };
      };
      conversations: {
        Row: {
          id: string;
          type: 'direct' | 'group';
          name: string | null;
          avatar_url: string | null;
          last_message_text: string | null;
          last_message_at: string | null;
          last_message_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          type: 'direct' | 'group';
          name?: string | null;
          avatar_url?: string | null;
          last_message_text?: string | null;
          last_message_at?: string | null;
          last_message_by?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          type?: 'direct' | 'group';
          name?: string | null;
          avatar_url?: string | null;
          last_message_text?: string | null;
          last_message_at?: string | null;
          last_message_by?: string | null;
          created_at?: string;
        };
      };
      conversation_participants: {
        Row: {
          id: string;
          conversation_id: string;
          user_id: string;
          role: 'admin' | 'member';
          joined_at: string;
          last_read_at: string | null;
          is_muted: boolean;
          is_pinned: boolean;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          user_id: string;
          role?: 'admin' | 'member';
          joined_at?: string;
          last_read_at?: string | null;
          is_muted?: boolean;
          is_pinned?: boolean;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          user_id?: string;
          role?: 'admin' | 'member';
          joined_at?: string;
          last_read_at?: string | null;
          is_muted?: boolean;
          is_pinned?: boolean;
        };
      };
      messages: {
        Row: {
          id: string;
          conversation_id: string;
          sender_id: string;
          content: string | null;
          media_url: string | null;
          media_type: 'image' | 'video' | 'audio' | 'file' | null;
          reply_to_id: string | null;
          is_edited: boolean;
          is_deleted: boolean;
          read_by: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          sender_id: string;
          content?: string | null;
          media_url?: string | null;
          media_type?: 'image' | 'video' | 'audio' | 'file' | null;
          reply_to_id?: string | null;
          is_edited?: boolean;
          is_deleted?: boolean;
          read_by?: string[];
          created_at?: string;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          sender_id?: string;
          content?: string | null;
          media_url?: string | null;
          media_type?: 'image' | 'video' | 'audio' | 'file' | null;
          reply_to_id?: string | null;
          is_edited?: boolean;
          is_deleted?: boolean;
          read_by?: string[];
          created_at?: string;
        };
      };
      stories: {
        Row: {
          id: string;
          user_id: string;
          media_url: string;
          media_type: 'image' | 'video';
          caption: string | null;
          link_url: string | null;
          views_count: number;
          expires_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          media_url: string;
          media_type: 'image' | 'video';
          caption?: string | null;
          link_url?: string | null;
          views_count?: number;
          expires_at: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          media_url?: string;
          media_type?: 'image' | 'video';
          caption?: string | null;
          link_url?: string | null;
          views_count?: number;
          expires_at?: string;
          created_at?: string;
        };
      };
      story_views: {
        Row: {
          id: string;
          story_id: string;
          user_id: string;
          viewed_at: string;
        };
        Insert: {
          id?: string;
          story_id: string;
          user_id: string;
          viewed_at?: string;
        };
        Update: {
          id?: string;
          story_id?: string;
          user_id?: string;
          viewed_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          actor_id: string;
          type: 'like' | 'comment' | 'follow' | 'mention' | 'message' | 'story_reply';
          post_id: string | null;
          comment_id: string | null;
          message: string | null;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          actor_id: string;
          type: 'like' | 'comment' | 'follow' | 'mention' | 'message' | 'story_reply';
          post_id?: string | null;
          comment_id?: string | null;
          message?: string | null;
          is_read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          actor_id?: string;
          type?: 'like' | 'comment' | 'follow' | 'mention' | 'message' | 'story_reply';
          post_id?: string | null;
          comment_id?: string | null;
          message?: string | null;
          is_read?: boolean;
          created_at?: string;
        };
      };
      bookmarks: {
        Row: {
          id: string;
          user_id: string;
          post_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          post_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          post_id?: string;
          created_at?: string;
        };
      };
      reports: {
        Row: {
          id: string;
          reporter_id: string;
          type: 'post' | 'comment' | 'user' | 'message';
          post_id: string | null;
          comment_id: string | null;
          reported_user_id: string | null;
          reason: 'spam' | 'harassment' | 'hate_speech' | 'nudity' | 'violence' | 'other';
          description: string | null;
          status: 'pending' | 'reviewed' | 'resolved';
          created_at: string;
        };
        Insert: {
          id?: string;
          reporter_id: string;
          type: 'post' | 'comment' | 'user' | 'message';
          post_id?: string | null;
          comment_id?: string | null;
          reported_user_id?: string | null;
          reason: 'spam' | 'harassment' | 'hate_speech' | 'nudity' | 'violence' | 'other';
          description?: string | null;
          status?: 'pending' | 'reviewed' | 'resolved';
          created_at?: string;
        };
        Update: {
          id?: string;
          reporter_id?: string;
          type?: 'post' | 'comment' | 'user' | 'message';
          post_id?: string | null;
          comment_id?: string | null;
          reported_user_id?: string | null;
          reason?: 'spam' | 'harassment' | 'hate_speech' | 'nudity' | 'violence' | 'other';
          description?: string | null;
          status?: 'pending' | 'reviewed' | 'resolved';
          created_at?: string;
        };
      };
    };
  };
}
