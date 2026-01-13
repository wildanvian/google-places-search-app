// src/features/map/mapSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  center: {
    lat: -6.9175,
    lng: 107.6191,
  },
  zoom: 12,
  markers: [],
};

const mapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    setMapCenter: (state, action) => {
      state.center = action.payload;
    },
    setMapZoom: (state, action) => {
      state.zoom = action.payload;
    },
    setMarkers: (state, action) => {
      state.markers = action.payload;
    },
    addMarker: (state, action) => {
      state.markers.push(action.payload);
    },
    clearMarkers: (state) => {
      state.markers = [];
    },
  },
});

export const {
  setMapCenter,
  setMapZoom,
  setMarkers,
  addMarker,
  clearMarkers,
} = mapSlice.actions;

export default mapSlice.reducer;