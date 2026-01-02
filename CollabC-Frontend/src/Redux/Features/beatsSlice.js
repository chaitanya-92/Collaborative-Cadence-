// src/Redux/Features/beatsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/api';

export const fetchBeats = createAsyncThunk('beats/fetchBeats', async () => {
  const res = await api.get('/beats/');
  return res.data;
});

const beatsSlice = createSlice({
  name: 'beats',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBeats.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBeats.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBeats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default beatsSlice.reducer;
