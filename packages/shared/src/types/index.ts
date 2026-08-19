export interface User {
  id: string;
  email: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  website: string;
  is_private: boolean;
  is_verified: boolean;
  last_active: string;
  created: string;
  updated: string;
}

export interface Profile {
  id: string;
  user_id: string;
  cover_photo: string;
  location: string;
  date_of_birth: string;
  gender: 'male' | 'female' | 'other' | 'prefer_not_to_say';
}

export interface Post {
  id: string;
  user_id: string;
  content: string;
  media: string[];
  media_type: 'image' | 'video' | 'gallery' | 'text';
  visibility: 'public' | 'followers' | 'private';
  likes_count: number;
  comments_count: number;
  shares_count: number;
  is_pinned: boolean;
  created: string;
  updated: string;
  user?: User;
  is_liked?: boolean;
  is_bookmarked?: boolean;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  parent_id: string | null;
  content: string;
  likes_count: number;
  created: string;
  user?: User;
  replies?: Comment[];
  is_liked?: boolean;
}

export interface Story {
  id: string;
  user_id: string;
  media: string;
  media_type: 'image' | 'video';
  caption: string;
  link_url: string;
  views_count: number;
  expires_at: string;
  created: string;
  user?: User;
  is_viewed?: boolean;
}

export interface Conversation {
  id: string;
  type: 'direct' | 'group';
  name: string;
  avatar: string;
  last_message_text: string;
  last_message_at: string;
  last_message_by: string;
  participants?: ConversationParticipant[];
  created: string;
}

export interface ConversationParticipant {
  id: string;
  conversation_id: string;
  user_id: string;
  role: 'admin' | 'member';
  joined_at: string;
  last_read_at: string;
  is_muted: boolean;
  user?: User;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  media: string;
  media_type: 'image' | 'video' | 'audio' | 'file';
  reply_to_id: string | null;
  is_edited: boolean;
  is_deleted: boolean;
  read_by: string[];
  created: string;
  sender?: User;
}

export interface Notification {
  id: string;
  user_id: string;
  actor_id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'message' | 'story_reply';
  post_id: string | null;
  comment_id: string | null;
  message: string;
  is_read: boolean;
  created: string;
  actor?: User;
  post?: Post;
}

export interface Follow {
  id: string;
  follower_id: string;
  following_id: string;
  created: string;
}

export interface Like {
  id: string;
  user_id: string;
  post_id: string | null;
  comment_id: string | null;
  created: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  post_id: string;
  created: string;
}

export interface Report {
  id: string;
  reporter_id: string;
  type: 'post' | 'comment' | 'user' | 'message';
  post_id: string | null;
  comment_id: string | null;
  reported_user_id: string | null;
  reason: 'spam' | 'harassment' | 'hate_speech' | 'nudity' | 'violence' | 'other';
  description: string;
  status: 'pending' | 'reviewed' | 'resolved';
  created: string;
}
