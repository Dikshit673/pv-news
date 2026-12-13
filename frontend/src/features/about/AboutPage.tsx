import { Link } from 'react-router';

const AboutPage = () => (
  <section className='about-page'>
    <div className='content-width'>
      <header className='about-page__intro'>
        <p className='eyebrow'>A little about us</p>
        <h1>
          Stay curious.
          <br />
          <em>Stay informed.</em>
        </h1>
        <p className='about-page__lead'>
          The Daily Brief brings headlines from across the world into one
          focused, easy-to-explore reading space.
        </p>
      </header>

      <div className='about-page__rule' />

      <div className='about-page__details'>
        <p className='eyebrow'>Our approach</p>
        <div>
          <p>
            Choose a topic, search for a story, and follow the headlines that
            matter to you. When something deserves a closer look, save it to
            your reading list and return whenever you like.
          </p>
          <p>
            We keep the experience simple: clear categories, direct links to
            publishers, and your saved stories kept on this device.
          </p>
          <div className='about-page__links'>
            <Link className='text-link' to='/'>
              Read the latest <span aria-hidden='true'>↗</span>
            </Link>
            <Link className='text-link' to='/favourites'>
              Visit your reading list <span aria-hidden='true'>↗</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutPage;
