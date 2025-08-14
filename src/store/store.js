import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from "../store/slices/weatherSlices.js";

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
  },
});
