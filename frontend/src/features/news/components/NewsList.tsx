import { useNavigate } from 'react-router';

import { useAuth } from '@/features/auth/hooks/useAuth';
import { saveStory } from '@/features/saved-news/state/savedNewsThunks';
import NewsCard from '@/shared/components/NewsCard';
import LoadingSpinner from '@/shared/components/ui/LoadingSpinner';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppRedux';
import { useToast } from '@/shared/hooks/useToast';
import type { News } from '@/shared/types/news';

import EmptyNewsState from './EmptyNewsState';

export const NewsList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { isLoading, articles } = useAppSelector((state) => state.news);

  const handleSave = async (news: News) => {
    if (!user) {
      showToast('Sign in to save stories to your reading list.', {
        type: 'info',
        actionLabel: 'Sign in',
        onAction: () => navigate('/login'),
      });
      return;
    }

    try {
      await dispatch(saveStory(news)).unwrap();
      showToast('Story saved to your reading list.', { type: 'success' });
    } catch (error) {
      showToast(
        typeof error === 'string' ? error : 'Could not save this story.'
      );
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (articles.length === 0) return <EmptyNewsState />;

  return articles.map((news, index) => (
    <NewsCard
      key={`${news.url}-${index}`}
      news={news}
      actionLabel='Save story'
      actionIcon='☆'
      onAction={() => void handleSave(news)}
    />
  ));
};
