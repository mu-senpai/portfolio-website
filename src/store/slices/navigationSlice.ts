import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { NavigationState, SectionKey } from "@/types";

const initialState: NavigationState = {
  scrollTarget: null,
  isScrolled: false,
};

/**
 * Redux slice managing navigation state for the portfolio.
 *
 * `scrollTarget` is set when the user clicks a nav link, and cleared
 * once the scroll animation completes. Components watch for changes
 * and invoke `scrollIntoView` on the matching section element.
 */
const navigationSlice = createSlice({
  name: "navigation",
  initialState,
  reducers: {
    /** Dispatch to request a scroll to a specific section */
    scrollToSection(state, action: PayloadAction<SectionKey>) {
      state.scrollTarget = action.payload;
    },

    /** Dispatch after the scroll animation completes */
    clearScrollTarget(state) {
      state.scrollTarget = null;
    },

    /** Tracks whether the page has been scrolled (for navbar styling) */
    setIsScrolled(state, action: PayloadAction<boolean>) {
      state.isScrolled = action.payload;
    },
  },
});

export const { scrollToSection, clearScrollTarget, setIsScrolled } =
  navigationSlice.actions;

export default navigationSlice.reducer;
