import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import rideReducer from "./rideSlice";

// This is the main Redux store for the entire app.
// It combines both slices: user (auth) and rides (ride data).
const store = configureStore({
  reducer: {
    user: userReducer,
    rides: rideReducer,
  },
});

export default store;
