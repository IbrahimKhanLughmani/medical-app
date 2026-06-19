import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import client from "@/api/client";
import { Appointment } from "@/models";

export const fetchAppointments = createAsyncThunk("appointments/fetch", async () => {
  const response = await client.get("/appointments");
  return Appointment.fromArray(response.data.data).map((a) => a.toPlainObject());
});

const appointmentsSlice = createSlice({
  name: "appointments",
  initialState: { data: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAppointments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAppointments.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAppointments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default appointmentsSlice.reducer;
