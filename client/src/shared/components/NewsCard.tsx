import { Link } from 'react-router';

import NewsImage from '@/shared/components/NewsImage';
import type { News } from '@/shared/types/news';

type NewsCardProps = {
  news: News;
  actionLabel: string;
  actionIcon: '☆' | '×';
  onAction: () => void;
};

const formatPublishedDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date unavailable';

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

const NewsCard = ({
  news,
  actionLabel,
  actionIcon,
  onAction,
}: NewsCardProps) => {
  const { title, author, source, description, url, urlToImage, publishedAt } =
    news;
  const sourceName = source?.name || 'News desk';
  const storyHref = `/story?url=${encodeURIComponent(url)}`;

  return (
    <article className='news-card'>
      <div className='news-card__image-wrap'>
        <Link
          className='news-card__image-link'
          to={storyHref}
          state={{ story: news }}
          aria-label={`Read story: ${title || 'Untitled story'}`}
        >
          <NewsImage
            className='news-card__image'
            src={urlToImage}
          />
        </Link>
        <button
          className='news-card__action'
          type='button'
          aria-label={actionLabel}
          title={actionLabel}
          onClick={onAction}
        >
          <span aria-hidden='true'>{actionIcon}</span>
        </button>
      </div>

      <div className='news-card__body'>
        <div className='news-card__byline'>
          <span>{sourceName}</span>
          <time dateTime={publishedAt}>{formatPublishedDate(publishedAt)}</time>
        </div>
        <Link
          className='news-card__story-link'
          to={storyHref}
          state={{ story: news }}
        >
          <h3 className='news-card__title'>{title || 'Untitled story'}</h3>
          <p className='news-card__description'>
            {description || 'Open the full story for more details.'}
          </p>
          <span className='news-card__read-more'>
            Read the story <span aria-hidden='true'>↗</span>
          </span>
        </Link>
        {author && author !== sourceName && (
          <p className='news-card__author'>By {author}</p>
        )}
      </div>
    </article>
  );
};

export default NewsCard;
