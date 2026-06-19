import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import client from "@/api/client";
import { User } from "@/models";

export const fetchUser = createAsyncThunk("user/fetch", async () => {
  const response = await client.get("/user");
  return User.fromJSON(response.data.data).toPlainObject();
});

const userSlice = createSlice({
  name: "user",
  initialState: { data: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default userSlice.reducer;
