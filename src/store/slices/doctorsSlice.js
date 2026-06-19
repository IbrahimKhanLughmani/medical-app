import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import client from "@/api/client";
import { Doctor } from "@/models";

export const fetchDoctors = createAsyncThunk("doctors/fetch", async () => {
  const response = await client.get("/doctors");
  return Doctor.fromArray(response.data.data).map((d) => d.toPlainObject());
});

const doctorsSlice = createSlice({
  name: "doctors",
  initialState: { data: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default doctorsSlice.reducer;
