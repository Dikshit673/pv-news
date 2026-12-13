import { useSavedNewsStore } from '../state/savedNewsStore';

const pageSizes = [6, 10, 15, 20];

const SavedNewsPageSizeSelect = () => {
  const pageSize = useSavedNewsStore((state) => state.pageSize);
  const setPageSize = useSavedNewsStore((state) => state.setPageSize);

  return (
    <label className='saved-page__page-size'>
      <span>Stories per page</span>
      <select
        value={pageSize}
        onChange={(event) =>
          setPageSize(Number(event.target.value))
        }
      >
        {pageSizes.map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
    </label>
  );
};

export default SavedNewsPageSizeSelect;
