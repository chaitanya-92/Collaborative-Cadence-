import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  positions: {}, // { id: { x, y, snapped, burst, selected } }
  draggingId: null,
  hoveredCard: null,
  activeFeature: null,
};

const dragSlice = createSlice({
  name: "drag",
  initialState,
  reducers: {
    setPosition: (state, action) => {
      const { id, x, y } = action.payload;
      state.positions[id] = {
        ...(state.positions[id] || {}),
        x,
        y,
        selected: state.positions[id]?.selected || false,
      };
    },
    setDraggingId: (state, action) => {
      state.draggingId = action.payload;
    },
    markSelected: (state, action) => {
      const { id } = action.payload;
      state.positions[id] = { ...(state.positions[id] || {}), selected: true };
    },
    setHoveredCard: (state, action) => {
      state.hoveredCard = action.payload;
    },
    snapCard: (state, action) => {
      const { id, x, y } = action.payload;
      state.positions[id] = { ...(state.positions[id] || {}), x, y, snapped: true };
    },
    setActiveFeature: (state, action) => {
      state.activeFeature = action.payload;
    },
    setBurst: (state, action) => {
      const { id, value } = action.payload;
      if (!state.positions[id]) state.positions[id] = {};
      state.positions[id].burst = value;
    },
    resetBurst: (state) => {
      Object.keys(state.positions).forEach((id) => {
        if (state.positions[id]) {
          state.positions[id] = {
            ...state.positions[id],
            snapped: false,
            burst: false,
            selected: false,
            x: 0,
            y: 0,
          };
        }
      });
      state.activeFeature = null;
    },
  },
});

export const {
  setPosition,
  setDraggingId,
  setHoveredCard,
  snapCard,
  setActiveFeature,
  setBurst,
  resetBurst,
  markSelected,
} = dragSlice.actions;

export default dragSlice.reducer;
