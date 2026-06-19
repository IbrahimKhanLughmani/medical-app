import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import client from "@/api/client";
import { Notification } from "@/models";

export const fetchNotifications = createAsyncThunk("notifications/fetch", async () => {
  const response = await client.get("/notifications");
  return Notification.fromArray(response.data.data).map((n) => n.toPlainObject());
});

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: { data: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default notificationsSlice.reducer;
