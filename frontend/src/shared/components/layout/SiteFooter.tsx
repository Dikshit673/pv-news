import { Link } from 'react-router';

import { setCategory, setCurrentPage } from '@/features/news/state/newsSlice';
import newsCategories from '@/shared/constants/newsCategories';
import { useAppDispatch } from '@/shared/hooks/useAppRedux';

const SiteFooter = () => {
  const dispatch = useAppDispatch();
  const year = new Date().getFullYear();

  const handleCategoryClick = (category: (typeof newsCategories)[number]) => {
    dispatch(setCurrentPage(1));
    dispatch(setCategory(category));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className='site-footer'>
      <div className='content-width'>
        <div className='site-footer__main'>
          <div className='site-footer__brand'>
            <Link className='site-footer__wordmark' to='/'>
              The Daily Brief
            </Link>
            <p>Good stories. A little more perspective.</p>
          </div>

          <div className='site-footer__topics'>
            <p className='eyebrow'>Explore a section</p>
            <div className='topic-links'>
              {newsCategories.map((category) => (
                <button
                  key={category}
                  type='button'
                  onClick={() => handleCategoryClick(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className='site-footer__bottom'>
          <span>© {year} The Daily Brief</span>
          <Link to='/about'>About this project</Link>
          <button
            type='button'
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
