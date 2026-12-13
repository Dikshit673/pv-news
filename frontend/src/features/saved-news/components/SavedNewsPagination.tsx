import Pagination from '@/shared/components/Pagination';
import { createPaginationItems } from '@/shared/utils/createPaginationItems';

import { useSavedNewsStore } from '../state/savedNewsStore';

const SavedNewsPagination = () => {
  const totalPages = useSavedNewsStore((state) => state.totalPages);
  const currentPage = useSavedNewsStore((state) => state.currentPage);
  const pageSize = useSavedNewsStore((state) => state.pageSize);
  const siblings = useSavedNewsStore((state) => state.siblings);
  const setCurrentPage = useSavedNewsStore((state) => state.setCurrentPage);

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

export default SavedNewsPagination;
