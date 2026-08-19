import { useEffect } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { useFeedStore } from '../stores/feedStore';
import { PostCard } from '../components/feed/PostCard';
import { PostComposer } from '../components/feed/PostComposer';
import { StoryBar } from '../components/stories/StoryBar';

export function FeedPage() {
  const { posts, isLoading, fetchPosts, loadMore, hasMore } = useFeedStore();

  useEffect(() => {
    fetchPosts(true);
  }, []);

  return (
    <AppShell>
      <div className="space-y-4">
        <StoryBar />
        <PostComposer />
        
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}

        {isLoading && (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
          </div>
        )}

        {hasMore && !isLoading && (
          <button
            onClick={loadMore}
            className="w-full py-3 text-primary-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            Cargar más
          </button>
        )}

        {!hasMore && posts.length > 0 && (
          <p className="text-center text-gray-500 py-8">
            Has llegado al final del feed
          </p>
        )}
      </div>
    </AppShell>
  );
}
