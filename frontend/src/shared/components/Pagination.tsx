type PaginationProps = {
  currentPage: number;
  totalPages: number;
  paginatingArray: (number | string)[];
  handlePagination: (page: number) => void;
};

const Pagination = ({
  currentPage,
  totalPages,
  paginatingArray,
  handlePagination,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <nav className='pagination' aria-label='News pages'>
      <button
        className='pagination__step'
        type='button'
        aria-label='Previous page'
        disabled={currentPage === 1}
        onClick={() => handlePagination(currentPage - 1)}
      >
        <span aria-hidden='true'>←</span> <span>Previous</span>
      </button>

      <div className='pagination__pages'>
        {paginatingArray.map((page, index) =>
          typeof page === 'number' ? (
            <button
              className={`pagination__page ${page === currentPage ? 'is-current' : ''}`}
              key={page}
              type='button'
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
              onClick={() => handlePagination(page)}
            >
              {page.toString().padStart(2, '0')}
            </button>
          ) : (
            <span className='pagination__ellipsis' key={`${page}-${index}`}>
              {page}
            </span>
          )
        )}
      </div>

      <button
        className='pagination__step'
        type='button'
        aria-label='Next page'
        disabled={currentPage === totalPages}
        onClick={() => handlePagination(currentPage + 1)}
      >
        <span>Next</span> <span aria-hidden='true'>→</span>
      </button>
    </nav>
  );
};

export default Pagination;
