import { useEffect } from 'react';

import { useToast } from '@/shared/hooks/useToast';

import SavedNewsPagination from './components/SavedNewsPagination';
import SavedNewsSection from './components/SavedNewsSection';
import { useSavedNewsStore } from './state/savedNewsStore';

const SavedNewsPage = () => {
  const fetchSavedStories = useSavedNewsStore((state) => state.fetchSavedStories);
  const { showToast } = useToast();

  useEffect(() => {
    let isMounted = true;

    void fetchSavedStories()
      .catch((error: unknown) => {
        if (isMounted) {
          showToast(
            typeof error === 'string' ? error : 'Could not load saved stories.'
          );
        }
      });

    return () => {
      isMounted = false;
    };
  }, [fetchSavedStories, showToast]);

  return (
    <>
      <SavedNewsSection />
      <SavedNewsPagination />
    </>
  );
};

export default SavedNewsPage;
