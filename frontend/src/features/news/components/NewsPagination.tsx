import { useEffect } from 'react';

import Pagination from '@/shared/components/Pagination';
import { createPaginationItems } from '@/shared/utils/createPaginationItems';

import { useNewsStore } from '../state/newsStore';

const NewsPagination = () => {
  const totalResults = useNewsStore((state) => state.totalResults);
  const totalPages = useNewsStore((state) => state.totalPages);
  const currentPage = useNewsStore((state) => state.currentPage);
  const pageSize = useNewsStore((state) => state.pageSize);
  const siblings = useNewsStore((state) => state.siblings);
  const setCurrentPage = useNewsStore((state) => state.setCurrentPage);
  const setTotalPages = useNewsStore((state) => state.setTotalPages);

  useEffect(() => {
    const pageCount = totalResults ? Math.ceil(totalResults / pageSize) : 1;
    setTotalPages(pageCount);
  }, [totalResults, pageSize, setTotalPages]);

  const paginatingArr = createPaginationItems(
    totalPages,
    currentPage,
    pageSize,
    siblings
  );

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      paginatingArray={paginatingArr}
      handlePagination={setCurrentPage}
    />
  );
};

export default NewsPagination;
