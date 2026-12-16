import { getOrderByNumberApi } from '@/utils/burger-api';
import { createAsyncThunk, createSlice, type SerializedError } from '@reduxjs/toolkit';

import type { TOrder } from '@/utils/types';

type OrderDetailsState = {
  orderData: TOrder | null;
  isLoading: boolean;
  error: SerializedError | null;
};

const initialState: OrderDetailsState = {
  orderData: null,
  isLoading: false,
  error: null,
};

export const fetchOrderDetails = createAsyncThunk(
  'orderDetails/fetchOrderDetails',
  async (orderNumber: number): Promise<TOrder> => {
    const response = await getOrderByNumberApi(orderNumber);

    if (!response.success) {
      throw new Error('Не удалось загрузить заказ');
    }

    const order = response.orders[0];
    if (!order) {
      throw new Error('Заказ не найден');
    }
    return order;
  }
);

export const orderDetailsSlice = createSlice({
  name: 'orderDetails',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrderDetails.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.orderData = null; //очистка предыдущего заказа
      })
      .addCase(fetchOrderDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderData = action.payload;
      })
      .addCase(fetchOrderDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error;
      });
  },
  selectors: {
    selectOrderDetails: (state): TOrder | null => state.orderData,
    selectOrderDetailsIsLoading: (state): boolean => state.isLoading,
    selectOrderDetailsError: (state): SerializedError | null => state.error,
  },
});

export const {
  selectOrderDetails,
  selectOrderDetailsIsLoading,
  selectOrderDetailsError,
} = orderDetailsSlice.selectors;

export default orderDetailsSlice.reducer;
