import Pagination from '@/shared/components/Pagination';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppRedux';
import { createPaginationItems } from '@/shared/utils/createPaginationItems';

import { setSavedNewsCurrentPage } from '../state/savedNewsSlice';

const SavedNewsPagination = () => {
  const dispatch = useAppDispatch();

  const { totalPages, currentPage, pageSize, siblings } = useAppSelector(
    (state) => state.favourites
  );

  const paginatingArr = createPaginationItems(
    totalPages,
    currentPage,
    pageSize,
    siblings
  );

  const handlePagination = (page: number) =>
    dispatch(setSavedNewsCurrentPage(page));

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      paginatingArray={paginatingArr}
      handlePagination={handlePagination}
    />
  );
};

export default SavedNewsPagination;
