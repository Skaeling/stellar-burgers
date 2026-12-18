import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { createOrder } from './orderSlice';

import type { TConstructorIngredient, TConstructorState } from '@/utils/types';

const initialState: TConstructorState = {
  bun: null,
  ingredients: [],
};

const constructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState,
  reducers: {
    addIngredient: (state, action: PayloadAction<TConstructorIngredient>): void => {
      const ingredient = action.payload;
      if (ingredient.type === 'bun') {
        state.bun = ingredient;
      } else {
        state.ingredients.push(ingredient);
      }
    },
    removeIngredient: (state, action: PayloadAction<string>): void => {
      state.ingredients = state.ingredients.filter(
        (ingredient) => ingredient.id !== action.payload
      );
    },
    moveIngredient: (
      state,
      action: PayloadAction<{ fromIndex: number; toIndex: number }>
    ): void => {
      const { fromIndex, toIndex } = action.payload;

      const ingredient = state.ingredients[fromIndex];
      const targetIngredient = state.ingredients[toIndex];

      if (!ingredient || !targetIngredient) {
        return;
      }

      state.ingredients[fromIndex] = targetIngredient;
      state.ingredients[toIndex] = ingredient;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(createOrder.fulfilled, () => initialState);
  },
  selectors: {
    selectConstructorItems: (state): TConstructorState => state,
  },
});

export const { addIngredient, removeIngredient, moveIngredient } =
  constructorSlice.actions;

export const { selectConstructorItems } = constructorSlice.selectors;

export default constructorSlice.reducer;
