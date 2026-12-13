import newsCategories, {
  type CategoryType,
} from '@/shared/constants/newsCategories';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppRedux';

import { setCategory, setCurrentPage } from '../state/newsSlice';

export const CategoryDropdown = () => {
  const dispatch = useAppDispatch();
  const { category } = useAppSelector((state) => state.news);

  const handleCategoryChange = (value: string) => {
    dispatch(setCurrentPage(1));
    dispatch(setCategory(value as CategoryType));
  };

  return (
    <label className='category-filter'>
      <span className='category-filter__label'>Browse by</span>
      <select
        className='category-filter__select'
        value={category}
        onChange={(event) => handleCategoryChange(event.target.value)}
      >
        {newsCategories.map((newsCategory) => (
          <option key={newsCategory} value={newsCategory}>
            {newsCategory}
          </option>
        ))}
      </select>
      <span className='category-filter__chevron' aria-hidden='true'>
        ↓
      </span>
    </label>
  );
};
