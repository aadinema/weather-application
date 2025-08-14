import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      return response.data;
    } catch (error) {
      // Improved error handling
      let errorMessage = 'Failed to fetch weather data';
      if (error.response) {
        if (error.response.status === 401) {
          errorMessage = 'Invalid API Key - Please check your configuration';
        } else if (error.response.status === 404) {
          errorMessage = 'City not found';
        } else {
          errorMessage = error.response.data.message || errorMessage;
        }
      }
      return rejectWithValue(errorMessage);
    }
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    data: null,
    loading: "idle",
    error: null,
  },
  reducers: {
    resetWeather: (state) => {
      state.data = null;
      state.loading = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = "pending";
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.payload?.message || "Failed to fetch weather data";
      });
  },
});

export const { resetWeather } = weatherSlice.actions;
export default weatherSlice.reducer;
