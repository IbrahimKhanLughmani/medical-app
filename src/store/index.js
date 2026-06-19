import "@/api/mock"; // initialise mock interceptors before any requests
import { configureStore } from "@reduxjs/toolkit";
import {
  doctorsReducer,
  categoriesReducer,
  userReducer,
  appointmentsReducer,
  messagesReducer,
  notificationsReducer,
} from "./slices";

export const store = configureStore({
  reducer: {
    doctors: doctorsReducer,
    categories: categoriesReducer,
    user: userReducer,
    appointments: appointmentsReducer,
    messages: messagesReducer,
    notifications: notificationsReducer,
  },
});
