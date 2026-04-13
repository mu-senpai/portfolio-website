import { configureStore } from "@reduxjs/toolkit";
import navigationReducer from "./slices/navigationSlice";

/**
 * Root Redux store for the portfolio application.
 *
 * Currently contains a single `navigation` slice that manages
 * scroll-to-section behaviour and navbar state.
 */
export const store = configureStore({
  reducer: {
    navigation: navigationReducer,
  },
});

/** Inferred root state type used throughout the app */
export type RootState = ReturnType<typeof store.getState>;

/** Inferred dispatch type for typed dispatch hooks */
export type AppDispatch = typeof store.dispatch;
