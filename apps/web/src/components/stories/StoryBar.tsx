import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { stories } from '@social/supabase-client';
import { useAuthStore } from '../../stores/authStore';
import { Avatar } from '../common/Avatar';
import type { Story } from '@social/shared';

export function StoryBar() {
  const [userStories, setUserStories] = useState<Story[]>([]);
  const { user } = useAuthStore();

  useEffect(() => {
    loadStories();
  }, []);

  const loadStories = async () => {
    try {
      const allStories = await stories.getFeed();
      setUserStories(allStories);
    } catch {
      // Stories not available
    }
  };

  const groupedStories = userStories.reduce((acc, story) => {
    if (!acc[story.user_id]) acc[story.user_id] = [];
    acc[story.user_id].push(story);
    return acc;
  }, {} as Record<string, Story[]>);

  const uniqueUsers = Object.keys(groupedStories);

  return (
    <div className="card">
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {user && (
          <button className="flex flex-col items-center gap-2 flex-shrink-0">
            <div className="relative">
              <Avatar src={user.avatar} name={user.name} size="lg" />
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-800">
                <Plus className="w-4 h-4 text-white" />
              </div>
            </div>
            <span className="text-xs text-gray-500 w-16 text-center truncate">Tu story</span>
          </button>
        )}

        {uniqueUsers.map((userId) => {
          const userStoryList = groupedStories[userId];
          const firstStory = userStoryList[0];
          const isViewed = userStoryList.every((s) => s.is_viewed);
          
          return (
            <button key={userId} className="flex flex-col items-center gap-2 flex-shrink-0">
              <div
                className={`p-1 rounded-full ${
                  isViewed
                    ? 'bg-gray-300 dark:bg-gray-600'
                    : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500'
                }`}
              >
                <div className="p-0.5 bg-white dark:bg-gray-800 rounded-full">
                  <Avatar
                    src={firstStory.user?.avatar}
                    name={firstStory.user?.name || 'User'}
                    size="lg"
                  />
                </div>
              </div>
              <span className="text-xs text-gray-500 w-16 text-center truncate">
                {firstStory.user?.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
