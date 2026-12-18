import { combineReducers } from '@reduxjs/toolkit';

import constructorReducer from './slices/constructorSlice';
import feedReducer from './slices/feedSlice';
import ingredientsReducer from './slices/ingredientsSlice';
import orderDetailsReducer from './slices/orderDetailsSlice';
import orderSlice from './slices/orderSlice';
import userSlice from './slices/userSlice';

export const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  feed: feedReducer,
  orderDetails: orderDetailsReducer,
  burgerConstructor: constructorReducer,
  user: userSlice,
  order: orderSlice,
});
