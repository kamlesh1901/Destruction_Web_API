import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import estimatesReducer from './slices/estimatesSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    estimates: estimatesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;