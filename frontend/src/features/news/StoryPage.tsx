import { Link, useLocation } from 'react-router';

import NewsImage from '@/shared/components/NewsImage';
import type { News } from '@/shared/types/news';

type StoryLocationState = {
  story?: News;
};

const getSafeArticleUrl = (value: string | null) => {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:'
      ? url.href
      : null;
  } catch {
    return null;
  }
};

const formatPublishedDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date unavailable';

  return new Intl.DateTimeFormat('en', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

const StoryPage = () => {
  const location = useLocation();
  const story = (location.state as StoryLocationState | null)?.story;
  const requestedUrl = new URLSearchParams(location.search).get('url');
  const articleUrl = getSafeArticleUrl(requestedUrl);
  const hasStory = Boolean(story && requestedUrl === story.url && articleUrl);

  if (!hasStory || !story || !articleUrl) {
    return (
      <section className='story-page'>
        <div className='content-width story-page__unavailable'>
          <p className='eyebrow'>Story preview</p>
          <h1>This story is best read at its source.</h1>
          <p>
            The in-app preview is unavailable. You can still visit the
            publisher’s article.
          </p>
          <div className='story-page__actions'>
            {articleUrl && (
              <a
                className='button-link'
                href={articleUrl}
                target='_blank'
                rel='noreferrer'
              >
                Visit article <span aria-hidden='true'>↗</span>
              </a>
            )}
            <Link className='text-link' to='/'>
              Back to headlines <span aria-hidden='true'>←</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const sourceName = story.source?.name || 'News desk';
  const title = story.title || 'Untitled story';

  return (
    <article className='story-page'>
      <div className='content-width story-page__content'>
        <Link className='story-page__back' to='/'>
          <span aria-hidden='true'>←</span> Back to headlines
        </Link>
        <header className='story-page__header'>
          <p className='eyebrow'>{sourceName}</p>
          <h1>{title}</h1>
          <div className='story-page__byline'>
            {story.author && <span>By {story.author}</span>}
            <time dateTime={story.publishedAt}>
              {formatPublishedDate(story.publishedAt)}
            </time>
          </div>
        </header>
        <NewsImage
          className='story-page__image'
          src={story.urlToImage}
        />
        <div className='story-page__body'>
          <p className='story-page__excerpt'>
            {story.description ||
              'Read the complete report directly from the publisher.'}
          </p>
          <div className='story-page__visit'>
            <p>
              Continue reading the full report from {sourceName}.
            </p>
            <a
              className='button-link'
              href={articleUrl}
              target='_blank'
              rel='noreferrer'
            >
              Visit article <span aria-hidden='true'>↗</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

export default StoryPage;
