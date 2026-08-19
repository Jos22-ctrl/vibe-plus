import { useState } from 'react';
import { Image, Smile, MapPin } from 'lucide-react';
import { Avatar } from '../common/Avatar';
import { useAuthStore } from '../../stores/authStore';
import { useFeedStore } from '../../stores/feedStore';
import { posts } from '@social/supabase-client';
import toast from 'react-hot-toast';

export function PostComposer() {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuthStore();
  const { addPost } = useFeedStore();

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setIsSubmitting(true);
    try {
      const newPost = await posts.create({ content, visibility: 'public' });
      addPost(newPost);
      setContent('');
      toast.success('¡Publicación creada!');
    } catch {
      toast.error('Error al crear la publicación');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <div className="card">
      <div className="flex gap-3">
        <Avatar src={user.avatar} name={user.name} />
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="¿Qué está pasando?"
            className="w-full resize-none border-0 bg-transparent focus:outline-none text-lg placeholder-gray-400 min-h-[100px]"
            maxLength={2000}
          />
          
          <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-primary-500 transition-colors">
                <Image className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-primary-500 transition-colors">
                <Smile className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-primary-500 transition-colors">
                <MapPin className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">
                {content.length}/2000
              </span>
              <button
                onClick={handleSubmit}
                disabled={!content.trim() || isSubmitting}
                className="btn-primary"
              >
                {isSubmitting ? 'Publicando...' : 'Publicar'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
