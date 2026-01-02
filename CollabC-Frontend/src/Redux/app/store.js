// store.js
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import themeReducer from "../Features/themeSlice";
import dragReducer from "../Features/dragSlice";
import lyricsReducer from "../Features/lyricsSlice";
import scrollReducer from "../Features/scrollSlice";
import beatsReducer from "../Features/beatsSlice";
import authReducer from "../Features/authSlice";

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage"; // uses localStorage in web

// 1️⃣ Create persist config
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["theme", "drag", "lyrics", "scroll", "auth"], // slices you want to persist
};

// 2️⃣ Combine reducers
const rootReducer = combineReducers({
  theme: themeReducer,
  drag: dragReducer,
  lyrics: lyricsReducer,
  scroll: scrollReducer,
  beats: beatsReducer,
  auth: authReducer,
});

// 3️⃣ Wrap rootReducer with persistReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4️⃣ Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// 5️⃣ Create persistor
export const persistor = persistStore(store);
