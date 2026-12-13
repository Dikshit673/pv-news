import { useEffect } from 'react';

import { useAppDispatch } from '@/shared/hooks/useAppRedux';
import { useToast } from '@/shared/hooks/useToast';

import SavedNewsPagination from './components/SavedNewsPagination';
import SavedNewsSection from './components/SavedNewsSection';
import { fetchSavedStories } from './state/savedNewsThunks';

const SavedNewsPage = () => {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();

  useEffect(() => {
    let isMounted = true;

    void dispatch(fetchSavedStories())
      .unwrap()
      .catch((error: unknown) => {
        if (isMounted) {
          showToast(
            typeof error === 'string'
              ? error
              : 'Could not load saved stories.'
          );
        }
      });

    return () => {
      isMounted = false;
    };
  }, [dispatch, showToast]);

  return (
    <>
      <SavedNewsSection />
      <SavedNewsPagination />
    </>
  );
};

export default SavedNewsPage;
