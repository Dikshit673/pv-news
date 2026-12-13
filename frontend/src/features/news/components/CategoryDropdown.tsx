import newsCategories, {
  type CategoryType,
} from '@/shared/constants/newsCategories';

import { useNewsStore } from '../state/newsStore';

export const CategoryDropdown = () => {
  const category = useNewsStore((state) => state.category);
  const setCategory = useNewsStore((state) => state.setCategory);
  const setCurrentPage = useNewsStore((state) => state.setCurrentPage);

  const handleCategoryChange = (value: string) => {
    setCurrentPage(1);
    setCategory(value as CategoryType);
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
