import { getIngredientsApi } from '@/utils/burger-api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { TIngredient } from '@/utils/types';

type IngredientsState = {
  items: TIngredient[];
  isLoading: boolean;
  error: string | null;
};

const initialState: IngredientsState = {
  items: [],
  isLoading: false,
  error: null,
};

export const fetchIngredients = createAsyncThunk(
  'ingredients/fetchIngredients',
  (): Promise<TIngredient[]> => getIngredientsApi()
);

const ingredientsSlise = createSlice({
  name: 'ingredients',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchIngredients.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchIngredients.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchIngredients.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Не удалось загрузить ингредиенты';
      });
  },
  selectors: {
    selectIngredients: (state): TIngredient[] => state.items,
    selectIngredientsLoading: (state): boolean => state.isLoading,
    selectIngredientsError: (state): string | null => state.error,
  },
});

export const { selectIngredients, selectIngredientsLoading, selectIngredientsError } =
  ingredientsSlise.selectors;

export default ingredientsSlise.reducer;
