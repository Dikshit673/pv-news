import type { SyntheticEvent } from 'react';

import newsPlaceholder from '@/assets/news-placeholder.svg';

type NewsImageProps = {
  src?: string | null;
  alt?: string;
  className: string;
};

const NewsImage = ({ src, alt = '', className }: NewsImageProps) => {
  const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
    const fallbackUrl = new URL(newsPlaceholder, window.location.href).href;
    if (event.currentTarget.src !== fallbackUrl) {
      event.currentTarget.src = newsPlaceholder;
    }
  };

  return (
    <img
      className={className}
      src={src || newsPlaceholder}
      alt={alt}
      loading='lazy'
      onError={handleImageError}
    />
  );
};

export default NewsImage;
