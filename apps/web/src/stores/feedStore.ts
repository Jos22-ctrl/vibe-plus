import { create } from 'zustand';
import { posts } from '@social/supabase-client';
import type { Post } from '@social/shared';

interface FeedState {
  posts: Post[];
  isLoading: boolean;
  page: number;
  hasMore: boolean;
  fetchPosts: (reset?: boolean) => Promise<void>;
  loadMore: () => Promise<void>;
  addPost: (post: Post) => void;
  removePost: (id: string) => void;
  updatePost: (id: string, data: Partial<Post>) => void;
}

export const useFeedStore = create<FeedState>((set, get) => ({
  posts: [],
  isLoading: false,
  page: 1,
  hasMore: true,

  fetchPosts: async (reset = false) => {
    const { page } = get();
    set({ isLoading: true });
    try {
      const result = await posts.getFeed(reset ? 1 : page);
      set((state) => ({
        posts: reset ? result.items : [...state.posts, ...result.items],
        page: reset ? 2 : state.page + 1,
        hasMore: result.items.length === 20,
        isLoading: false,
      }));
    } catch {
      set({ isLoading: false });
    }
  },

  loadMore: async () => {
    const { hasMore, isLoading } = get();
    if (hasMore && !isLoading) {
      await get().fetchPosts();
    }
  },

  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
  removePost: (id) => set((state) => ({ posts: state.posts.filter((p) => p.id !== id) })),
  updatePost: (id, data) =>
    set((state) => ({
      posts: state.posts.map((p) => (p.id === id ? { ...p, ...data } : p)),
    })),
}));
