import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { type User } from '@/types/user.types';

interface AuthSliceType {
  user: User | null;
  isAuth: boolean;
}

const initialState: AuthSliceType = {
  user: null,
  isAuth: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (state, action) => {
      const { user } = action.payload;
      state.user = user;
      state.isAuth = true;
    },

    logout: (state) => {
      state.user = null;
      state.isAuth = false;
    },

    setUser: (state, action) => {
      const user = action.payload;
      state.user = user;
    },

    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (!state.user) return;
      state.user = { ...state.user, ...action.payload };
    },
  },
});

export const { setAuth, logout, setUser, updateUser } = authSlice.actions;
export default authSlice.reducer;
