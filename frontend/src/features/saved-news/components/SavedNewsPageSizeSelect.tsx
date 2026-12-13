import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppRedux';

import { setSavedNewsPageSize } from '../state/savedNewsSlice';

const pageSizes = [6, 10, 15, 20];

const SavedNewsPageSizeSelect = () => {
  const dispatch = useAppDispatch();
  const pageSize = useAppSelector((state) => state.favourites.pageSize);

  return (
    <label className='saved-page__page-size'>
      <span>Stories per page</span>
      <select
        value={pageSize}
        onChange={(event) =>
          dispatch(setSavedNewsPageSize(Number(event.target.value)))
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
