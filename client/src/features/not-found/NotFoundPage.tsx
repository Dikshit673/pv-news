import { Link } from 'react-router';

const NotFoundPage = () => (
  <section className='not-found-page'>
    <div className='content-width not-found-page__content'>
      <p className='eyebrow'>Page not found</p>
      <h1>That story isn't here.</h1>
      <p>The page may have moved, or the address may be out of date.</p>
      <Link className='button-link' to='/'>
        Return to the front page <span aria-hidden='true'>↗</span>
      </Link>
    </div>
    <span className='not-found-page__number' aria-hidden='true'>
      404
    </span>
  </section>
);

export default NotFoundPage;
