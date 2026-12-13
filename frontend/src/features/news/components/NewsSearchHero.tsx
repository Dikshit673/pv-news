import { type FormEvent, useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppRedux';

import { setCurrentPage, setQuery } from '../state/newsSlice';

const NewsSearchHero = () => {
  const dispatch = useAppDispatch();
  const { query } = useAppSelector((state) => state.news);
  const [searchQuery, setSearchQuery] = useState(query);
  const today = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(setCurrentPage(1));
    dispatch(setQuery(searchQuery.trim()));
  };

  return (
    <section className='news-hero'>
      <div className='content-width news-hero__inner'>
        <p className='eyebrow news-hero__date'>
          <span className='status-dot' aria-hidden='true' />
          Your daily briefing <span aria-hidden='true'>/</span> {today}
        </p>
        <div className='news-hero__content'>
          <div className='news-hero__copy'>
            <h1>
              News worth
              <br />
              <em>your attention.</em>
            </h1>
            <p>
              A thoughtful look at the stories shaping today, gathered in one
              place.
            </p>
          </div>
          <form className='news-search' onSubmit={handleSearch}>
            <label className='sr-only' htmlFor='news-search'>
              Search headlines
            </label>
            <input
              id='news-search'
              type='search'
              placeholder='Search a topic, place, or person'
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <button type='submit' aria-label='Search headlines'>
              Search <span aria-hidden='true'>↗</span>
            </button>
          </form>
        </div>
        <div className='news-hero__index' aria-hidden='true'>
          <span>EST. 2025</span>
          <span>READ WITH CURIOSITY</span>
        </div>
      </div>
    </section>
  );
};

export default NewsSearchHero;
