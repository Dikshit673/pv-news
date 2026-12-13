import { useEffect } from 'react';

import Pagination from '@/shared/components/Pagination';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppRedux';
import { createPaginationItems } from '@/shared/utils/createPaginationItems';

import { setCurrentPage, setTotalPage } from '../state/newsSlice';

const NewsPagination = () => {
  const dispatch = useAppDispatch();
  const { totalResults, totalPages, currentPage, pageSize, siblings } =
    useAppSelector((state) => state.news);

  useEffect(() => {
    const pageCount = totalResults ? Math.ceil(totalResults / pageSize) : 1;
    dispatch(setTotalPage(pageCount));
  }, [totalResults, pageSize, dispatch]);

  const paginatingArr = createPaginationItems(
    totalPages,
    currentPage,
    pageSize,
    siblings
  );

  const handlePagination = (page: number) => dispatch(setCurrentPage(page));

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      paginatingArray={paginatingArr}
      handlePagination={handlePagination}
    />
  );
};

export default NewsPagination;
