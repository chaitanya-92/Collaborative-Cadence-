// src/redux/lyricsSlice.js
import { createSlice } from "@reduxjs/toolkit";

const lyricsSlice = createSlice({
  name: "lyrics",
  initialState: {
    list: [], // start empty
  },
  reducers: {
    addLyrics: (state, action) => {
      state.list.push({
        id: Date.now(), // unique id
        ...action.payload, // { title, artist, description }
      });
    },
    removeLyrics: (state, action) => {
      state.list = state.list.filter((l) => l.id !== action.payload);
    },
  },
}); 

export const { addLyrics, removeLyrics } = lyricsSlice.actions;
export default lyricsSlice.reducer;
