import { combineReducers } from '@reduxjs/toolkit';

import feedReducer from './slices/feedSlice';
import ingredientsReducer from './slices/ingredientsSlice';

export const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  feed: feedReducer,
});
