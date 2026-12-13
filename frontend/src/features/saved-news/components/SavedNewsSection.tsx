import { useAppSelector } from '@/shared/hooks/useAppRedux';

import SavedNewsList from './SavedNewsList';
import SavedNewsPageSizeSelect from './SavedNewsPageSizeSelect';

const SavedNewsSection = () => {
  const savedCount = useAppSelector(
    (state) => state.favourites.savedNews.length
  );

  return (
    <section className='saved-page' aria-labelledby='saved-page-title'>
      <div className='content-width'>
        <header className='saved-page__header'>
          <div>
            <p className='eyebrow'>Your reading list</p>
            <h1 id='saved-page-title'>Saved stories</h1>
            <p>
              Keep the stories you want to come back to, all in one place.
            </p>
          </div>
          <span className='saved-page__count'>
            {savedCount.toString().padStart(2, '0')} saved
          </span>
        </header>

        <div className='saved-page__toolbar'>
          <span>Stories worth a second read</span>
          <SavedNewsPageSizeSelect />
        </div>

        <div className='story-grid'>
          <SavedNewsList />
        </div>
      </div>
    </section>
  );
};

export default SavedNewsSection;
