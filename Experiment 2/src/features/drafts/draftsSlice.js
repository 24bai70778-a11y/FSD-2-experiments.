import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { mockApi } from "../../api/mockApi";

// Each thunk = one async workflow: dispatch -> pending -> (fulfilled | rejected)
export const fetchDrafts = createAsyncThunk("drafts/fetchDrafts", async () => {
  return await mockApi.fetchDrafts();
});

export const saveDraft = createAsyncThunk("drafts/saveDraft", async (draft) => {
  return await mockApi.saveDraft(draft);
});

export const updateDraft = createAsyncThunk("drafts/updateDraft", async ({ id, changes }) => {
  return await mockApi.updateDraft(id, changes);
});

export const deleteDraft = createAsyncThunk("drafts/deleteDraft", async (id) => {
  return await mockApi.deleteDraft(id);
});

const draftsSlice = createSlice({
  name: "drafts",
  initialState: {
    items: [],
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDrafts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchDrafts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchDrafts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(saveDraft.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateDraft.fulfilled, (state, action) => {
        const idx = state.items.findIndex((d) => d.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteDraft.fulfilled, (state, action) => {
        state.items = state.items.filter((d) => d.id !== action.payload);
      });
  },
});

export default draftsSlice.reducer;
