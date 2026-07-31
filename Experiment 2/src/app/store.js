import { configureStore } from "@reduxjs/toolkit";
import draftsReducer from "../features/drafts/draftsSlice";
import filtersReducer from "../features/filters/filtersSlice";

export const store = configureStore({
  reducer: {
    drafts: draftsReducer,
    filters: filtersReducer,
  },
});
