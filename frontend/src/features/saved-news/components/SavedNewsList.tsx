import { useMemo } from 'react';

import NewsCard from '@/shared/components/NewsCard';
import LoadingSpinner from '@/shared/components/ui/LoadingSpinner';
import { useToast } from '@/shared/hooks/useToast';

import { useSavedNewsStore } from '../state/savedNewsStore';
import EmptySavedNews from './EmptySavedNews';

const SavedNewsList = () => {
  const savedNews = useSavedNewsStore((state) => state.savedNews);
  const currentPage = useSavedNewsStore((state) => state.currentPage);
  const pageSize = useSavedNewsStore((state) => state.pageSize);
  const isLoading = useSavedNewsStore((state) => state.isLoading);
  const deleteSavedStory = useSavedNewsStore((state) => state.deleteSavedStory);
  const { showToast } = useToast();
  const visibleNews = useMemo(
    () => savedNews.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [savedNews, currentPage, pageSize]
  );

  const handleRemove = async (saveId: string) => {
    try {
      await deleteSavedStory(saveId);
    } catch (error) {
      showToast(
        typeof error === 'string' ? error : 'Could not remove this story.'
      );
    }
  };

  if (isLoading) return <LoadingSpinner label='Loading saved stories' />;
  if (visibleNews.length === 0) return <EmptySavedNews />;

  return visibleNews.map(({ saveId, ...news }) => (
    <NewsCard
      key={saveId}
      news={news}
      actionLabel='Remove from saved stories'
      actionIcon='×'
      onAction={() => void handleRemove(saveId)}
    />
  ));
};

export default SavedNewsList;
