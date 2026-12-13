import { configureStore } from '@reduxjs/toolkit';

import newsReducer from '@/features/news/state/newsSlice';
import savedNewsReducer from '@/features/saved-news/state/savedNewsSlice';

const store = configureStore({
  reducer: {
    news: newsReducer,
    favourites: savedNewsReducer,
  },
});

export default store;
