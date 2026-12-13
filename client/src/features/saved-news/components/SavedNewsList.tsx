import { useMemo } from 'react';

import NewsCard from '@/shared/components/NewsCard';
import LoadingSpinner from '@/shared/components/ui/LoadingSpinner';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppRedux';
import { useToast } from '@/shared/hooks/useToast';

import { deleteSavedStory } from '../state/savedNewsThunks';
import EmptySavedNews from './EmptySavedNews';

const SavedNewsList = () => {
  const dispatch = useAppDispatch();
  const { savedNews, currentPage, pageSize, isLoading } = useAppSelector(
    (state) => state.favourites
  );
  const { showToast } = useToast();
  const visibleNews = useMemo(
    () =>
      savedNews.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [savedNews, currentPage, pageSize]
  );

  const handleRemove = async (saveId: string) => {
    try {
      await dispatch(deleteSavedStory(saveId)).unwrap();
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
