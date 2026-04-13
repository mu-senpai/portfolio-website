import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store";

/**
 * Pre-typed `useDispatch` hook — use this instead of plain `useDispatch`
 * to get proper typing for thunks and action creators.
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

/**
 * Pre-typed `useSelector` hook — use this instead of plain `useSelector`
 * to automatically infer the `RootState` type.
 */
export const useAppSelector = useSelector.withTypes<RootState>();
