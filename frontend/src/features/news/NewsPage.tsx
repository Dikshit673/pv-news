import NewsPagination from './components/NewsPagination';
import NewsSearchHero from './components/NewsSearchHero';
import NewsSection from './components/NewsSection';

const NewsPage = () => {
  return (
    <>
      <NewsSearchHero />
      <NewsSection />
      <NewsPagination />
    </>
  );
};

export default NewsPage;
