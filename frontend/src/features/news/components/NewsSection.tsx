import { useCallback, useEffect } from 'react';

import { useToast } from '@/shared/hooks/useToast';

import { useNewsStore } from '../state/newsStore';
import { CategoryDropdown } from './CategoryDropdown';
import { NewsList } from './NewsList';

const NewsSection = () => {
  const currentPage = useNewsStore((state) => state.currentPage);
  const pageSize = useNewsStore((state) => state.pageSize);
  const query = useNewsStore((state) => state.query);
  const category = useNewsStore((state) => state.category);
  const country = useNewsStore((state) => state.country);
  const totalResults = useNewsStore((state) => state.totalResults);
  const error = useNewsStore((state) => state.error);
  const isLoading = useNewsStore((state) => state.isLoading);
  const loadNews = useNewsStore((state) => state.loadNews);
  const { showToast } = useToast();

  const requestNews = useCallback(
    () => loadNews({ page: currentPage, pageSize, query, category, country }),
    [loadNews, currentPage, pageSize, query, category, country]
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
