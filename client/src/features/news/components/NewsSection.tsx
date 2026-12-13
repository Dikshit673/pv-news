import { useCallback, useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppRedux';
import { useToast } from '@/shared/hooks/useToast';

import fetchNews from '../api/fetchNews';
import { CategoryDropdown } from './CategoryDropdown';
import { NewsList } from './NewsList';

const NewsSection = () => {
  const dispatch = useAppDispatch();
  const {
    currentPage,
    pageSize,
    query,
    category,
    country,
    totalResults,
    error,
    isLoading,
  } = useAppSelector((state) => state.news);
  const { showToast } = useToast();

  const requestNews = useCallback(
    () =>
      dispatch(
        fetchNews({ page: currentPage, pageSize, query, category, country })
      ),
    [dispatch, currentPage, pageSize, query, category, country]
  );

  useEffect(() => {
    void requestNews();
  }, [requestNews]);

  useEffect(() => {
    if (!error) return;
    showToast(error, {
      actionLabel: 'Try again',
      onAction: () => {
        void requestNews();
      },
    });
  }, [error, requestNews, showToast]);

  return (
    <section className='story-section' aria-labelledby='story-section-title'>
      <div className='content-width'>
        <header className='section-heading'>
          <div>
            <p className='eyebrow'>The latest</p>
            <h2 id='story-section-title'>
              {query ? `Stories on ${query}` : 'Top stories'}
            </h2>
            <p className='section-heading__summary'>
              {totalResults
                ? `${totalResults.toLocaleString()} headlines to explore`
                : 'A considered selection of headlines from around the world.'}
            </p>
          </div>
          <CategoryDropdown />
        </header>

        <div className='story-grid' aria-busy={isLoading}>
          <NewsList />
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
