import { Link } from 'react-router';

const EmptySavedNews = () => (
  <div className='empty-state empty-state--saved'>
    <span className='empty-state__mark' aria-hidden='true'>
      ☆
    </span>
    <div>
      <p className='eyebrow'>A clean slate</p>
      <h3>No saved stories yet.</h3>
      <p>Save an article from the latest headlines and it will appear here.</p>
      <Link className='text-link' to='/'>
        Explore the latest <span aria-hidden='true'>↗</span>
      </Link>
    </div>
  </div>
);

export default EmptySavedNews;
