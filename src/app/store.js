// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import placesReducer from '../features/places/placesSlice';
import mapReducer from '../features/map/mapSlice';

export const store = configureStore({
  reducer: {
    places: placesReducer,
    map: mapReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['map/setMapInstance'],
        ignoredActionPaths: ['payload.map'],
        ignoredPaths: ['map.mapInstance'],
      },
    }),
  devTools: import.meta.env.DEV,
});

export default store;