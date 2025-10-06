// //Storing the state in Local Storage without persist
// import { createSlice } from "@reduxjs/toolkit";


// const savedTheme = localStorage.getItem("theme") || "dark";

// const initialState = {
//   mode: savedTheme,
// };
// const themeSlice = createSlice({
//   name: "theme",
//   initialState,
//   reducers: {     
//     toggleTheme: (state) => {
//       state.mode = state.mode === "dark" ? "light" : "dark";
//       localStorage.setItem("theme", state.mode);
//     },
//     setTheme: (state, action) => {
//       state.mode = action.payload; // "dark" or "light"
//       localStorage.setItem("theme", state.mode);
//     }
//   }
// });

// export const { toggleTheme, setTheme } = themeSlice.actions;
// export default themeSlice.reducer;



//Doing it

// themeSlice.js
import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
  name: "theme",
  initialState: { mode: "dark" }, // default, Redux Persist will override if saved
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "dark" ? "light" : "dark";
    },
    setTheme: (state, action) => {
      state.mode = action.payload; // "dark" or "light"
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
