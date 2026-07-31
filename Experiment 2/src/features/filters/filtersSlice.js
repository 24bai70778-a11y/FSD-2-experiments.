import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filters",
  initialState: {
    platform: "all",
    search: "",
    sortBy: "newest",
  },
  reducers: {
    setPlatformFilter: (state, action) => {
      state.platform = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
  },
});

export const { setPlatformFilter, setSearch, setSortBy } = filtersSlice.actions;
export default filtersSlice.reducer;
