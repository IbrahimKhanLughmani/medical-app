import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import client from "@/api/client";
import { Message } from "@/models";

export const fetchMessages = createAsyncThunk("messages/fetch", async () => {
  const response = await client.get("/messages");
  return Message.fromArray(response.data.data).map((m) => m.toPlainObject());
});

const messagesSlice = createSlice({
  name: "messages",
  initialState: { data: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default messagesSlice.reducer;
