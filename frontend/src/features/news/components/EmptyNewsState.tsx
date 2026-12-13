import { Link } from 'react-router';

const EmptyNewsState = () => (
  <div className='empty-state'>
    <span className='empty-state__mark' aria-hidden='true'>
      0
    </span>
    <div>
      <p className='eyebrow'>No stories found</p>
      <h3>Try a different search.</h3>
      <p>Adjust your topic or choose another category to see more headlines.</p>
      <Link className='text-link' to='/'>
        Back to the latest <span aria-hidden='true'>↗</span>
      </Link>
    </div>
  </div>
);

export default EmptyNewsState;
