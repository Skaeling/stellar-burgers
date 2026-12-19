import {
  forgotPasswordApi,
  getUserApi,
  loginUserApi,
  logoutApi,
  refreshToken,
  registerUserApi,
  resetPasswordApi,
  updateUserApi,
  type TLoginData,
  type TRegisterData,
} from '@/utils/burger-api';
import { deleteCookie, getCookie, setCookie } from '@/utils/cookie';
import { createAsyncThunk, createSlice, type SerializedError } from '@reduxjs/toolkit';

import type { RootState } from '../store';
import type { TUser } from '@/utils/types';

type UserState = {
  user: TUser | null;
  isLoading: boolean;
  isAuthChecked: boolean;
  error: SerializedError | null;
  isUpdating: boolean;
  updateError: SerializedError | null;
};

const initialState: UserState = {
  user: null,
  isLoading: false,
  isAuthChecked: false,
  error: null,
  isUpdating: false,
  updateError: null,
};

export const registerUser = createAsyncThunk(
  'user/register',
  async (data: TRegisterData): Promise<TUser> => {
    const response = await registerUserApi(data);

    setCookie('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);

    return response.user;
  }
);

export const loginUser = createAsyncThunk(
  'user/login',
  async (data: TLoginData): Promise<TUser> => {
    const response = await loginUserApi(data);

    setCookie('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);

    return response.user;
  }
);

export const checkUserAuth = createAsyncThunk(
  'user/checkAuth',
  async (): Promise<TUser | null> => {
    const accessToken = getCookie('accessToken');
    const storedRefreshToken = localStorage.getItem('refreshToken');

    if (!accessToken && !storedRefreshToken) {
      return null;
    }

    if (!accessToken) {
      await refreshToken();
    }

    const response = await getUserApi();

    if (!response.success) {
      throw new Error('Не получены данные пользователя');
    }
    return response.user;
  },
  {
    condition: (_arg, api): boolean => {
      const state = api.getState() as RootState;
      return !state.user.isAuthChecked && !state.user.isLoading;
    },
  }
);

export const logoutUser = createAsyncThunk('user/logout', async (): Promise<void> => {
  const response = await logoutApi();

  if (!response.success) {
    throw new Error('Не удалось осуществить выход из аккаунта');
  }

  deleteCookie('accessToken');
  localStorage.removeItem('refreshToken');
});

export const updateUser = createAsyncThunk(
  'user/update',
  async (data: Partial<TRegisterData>): Promise<TUser> => {
    const response = await updateUserApi(data);
    if (!response.success) {
      throw new Error('Данные не были сохранены');
    }

    return response.user;
  }
);

export const forgotPassword = createAsyncThunk(
  'user/forgotPassword',
  async (data: { email: string }): Promise<void> => {
    await forgotPasswordApi(data);
    localStorage.setItem('resetPassword', 'true');
  }
);

export const resetPassword = createAsyncThunk(
  'user/resetPassword',
  async (data: { password: string; token: string }): Promise<void> => {
    await resetPasswordApi(data);
    localStorage.removeItem('resetPassword');
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUserError: (state): void => {
      state.error = null;
    },
    clearUpdateUserError: (state): void => {
      state.updateError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.error = action.error;
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.error = action.error;
      })
      .addCase(checkUserAuth.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(checkUserAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = action.payload;
      })
      .addCase(checkUserAuth.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = null;
        state.error = action.error;
      })
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error;
      })
      .addCase(updateUser.pending, (state) => {
        state.isUpdating = true;
        state.updateError = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.user = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.isUpdating = false;
        state.updateError = action.error;
      });
  },
  selectors: {
    selectUser: (state): TUser | null => state.user,
    selectUserLoading: (state): boolean => state.isLoading,
    selectisAuthChecked: (state): boolean => state.isAuthChecked,
    selectUserError: (state): SerializedError | null => state.error,
    selectUserUpdating: (state): boolean => state.isUpdating,
    selectUpdateUserError: (state): SerializedError | null => state.updateError,
  },
});

export const { clearUserError, clearUpdateUserError } = userSlice.actions;

export const {
  selectUser,
  selectUserLoading,
  selectisAuthChecked,
  selectUserError,
  selectUserUpdating,
  selectUpdateUserError,
} = userSlice.selectors;

export default userSlice.reducer;
