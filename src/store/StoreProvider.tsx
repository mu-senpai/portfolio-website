"use client";

import { Provider } from "react-redux";
import { store } from "@/store";

interface StoreProviderProps {
  children: React.ReactNode;
}

/**
 * Client-side Redux store provider.
 * Wraps the app in the Redux Provider so all client components
 * can access the store via `useAppSelector` and `useAppDispatch`.
 */
export default function StoreProvider({ children }: StoreProviderProps) {
  return <Provider store={store}>{children}</Provider>;
}
