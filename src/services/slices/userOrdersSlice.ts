import { getOrdersApi } from '@/utils/burger-api';
import { createAsyncThunk, createSlice, type SerializedError } from '@reduxjs/toolkit';

import { logoutUser } from './userSlice';

import type { TOrder } from '@/utils/types';

type UserOrdersState = {
  orders: TOrder[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: SerializedError | null;
  currentRequestId: string | null;
};

const initialState: UserOrdersState = {
  orders: [],
  status: 'idle',
  error: null,
  currentRequestId: null,
};

export const fetchUserOrders = createAsyncThunk('userOrders/fetch', getOrdersApi);

const userOrdersSlice = createSlice({
  name: 'userOrders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserOrders.pending, (state, action) => {
        state.status = 'loading';
        state.error = null;
        state.currentRequestId = action.meta.requestId;
      })

      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }
        state.status = 'succeeded';
        state.orders = action.payload;
        state.currentRequestId = null;
      })

      .addCase(fetchUserOrders.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }
        state.status = 'failed';
        state.error = action.error;
        state.currentRequestId = null;
      })
      .addCase(logoutUser.fulfilled, () => initialState);
  },
  selectors: {
    selectUserOrders: (state) => state.orders,
    selectUserOrdersStatus: (state) => state.status,
    selectUserOrdersError: (state) => state.error,
  },
});

export const { selectUserOrders, selectUserOrdersStatus, selectUserOrdersError } =
  userOrdersSlice.selectors;

export default userOrdersSlice.reducer;
