// src/features/places/placesSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock data stored in Redux state (as per requirement: "manage mock data within the application state")
const initialMockPlaces = [
  {
    place_id: 'mock_1',
    description: 'Gedung Sate, Jl. Diponegoro No.22, Bandung',
    structured_formatting: {
      main_text: 'Gedung Sate',
      secondary_text: 'Jl. Diponegoro No.22, Citarum, Bandung Wetan',
    },
    types: ['landmark', 'tourist_attraction'],
    geometry: { location: { lat: -6.9024754, lng: 107.6186491 } },
    name: 'Gedung Sate',
    rating: 4.6,
  },
  {
    place_id: 'mock_2',
    description: 'Trans Studio Bandung, Jl. Gatot Subroto, Bandung',
    structured_formatting: {
      main_text: 'Trans Studio Bandung',
      secondary_text: 'Jl. Gatot Subroto No.289, Cibangkong',
    },
    types: ['amusement_park', 'tourist_attraction'],
    geometry: { location: { lat: -6.9436396, lng: 107.6373552 } },
    name: 'Trans Studio Bandung',
    rating: 4.5,
  },
  {
    place_id: 'mock_3',
    description: 'Braga Street, Bandung',
    structured_formatting: {
      main_text: 'Braga Street',
      secondary_text: 'Jl. Braga, Braga, Sumur Bandung',
    },
    types: ['route', 'tourist_attraction'],
    geometry: { location: { lat: -6.9174639, lng: 107.6091056 } },
    name: 'Braga Street',
    rating: 4.4,
  },
  {
    place_id: 'mock_4',
    description: 'Tangkuban Perahu, Lembang, Bandung',
    structured_formatting: {
      main_text: 'Tangkuban Perahu',
      secondary_text: 'Cikahuripan, Lembang, West Bandung',
    },
    types: ['natural_feature', 'tourist_attraction'],
    geometry: { location: { lat: -6.7597, lng: 107.6098 } },
    name: 'Tangkuban Perahu',
    rating: 4.5,
  },
  {
    place_id: 'mock_5',
    description: 'Cihampelas Walk, Bandung',
    structured_formatting: {
      main_text: 'Cihampelas Walk',
      secondary_text: 'Jl. Cihampelas No.160, Cipaganti',
    },
    types: ['shopping_mall'],
    geometry: { location: { lat: -6.8950, lng: 107.6063 } },
    name: 'Cihampelas Walk',
    rating: 4.4,
  },
  {
    place_id: 'mock_6',
    description: 'Saung Angklung Udjo, Bandung',
    structured_formatting: {
      main_text: 'Saung Angklung Udjo',
      secondary_text: 'Jl. Padasuka No.118, Pasirlayung',
    },
    types: ['tourist_attraction', 'cultural_center'],
    geometry: { location: { lat: -6.9030, lng: 107.6540 } },
    name: 'Saung Angklung Udjo',
    rating: 4.7,
  },
  {
    place_id: 'mock_7',
    description: 'Paris Van Java Mall, Bandung',
    structured_formatting: {
      main_text: 'Paris Van Java Mall',
      secondary_text: 'Jl. Sukajadi No.137-139, Sukagalih',
    },
    types: ['shopping_mall'],
    geometry: { location: { lat: -6.8945, lng: 107.6015 } },
    name: 'Paris Van Java Mall',
    rating: 4.5,
  },
  {
    place_id: 'mock_8',
    description: 'Museum Geologi Bandung',
    structured_formatting: {
      main_text: 'Museum Geologi',
      secondary_text: 'Jl. Diponegoro No.57, Cihaur Geulis',
    },
    types: ['museum', 'tourist_attraction'],
    geometry: { location: { lat: -6.9005, lng: 107.6215 } },
    name: 'Museum Geologi',
    rating: 4.6,
  },
];

// Async thunk for searching places (simulates API call with mock data)
export const searchPlaces = createAsyncThunk(
  'places/searchPlaces',
  async (query, { getState, rejectWithValue }) => {
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Get current mock data from state
      const { mockData } = getState().places;
      
      const lowerQuery = query.toLowerCase();
      const results = mockData.filter((place) => {
        return (
          place.description.toLowerCase().includes(lowerQuery) ||
          place.structured_formatting.main_text.toLowerCase().includes(lowerQuery) ||
          place.structured_formatting.secondary_text.toLowerCase().includes(lowerQuery)
        );
      });
      
      return results;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  searchQuery: '',
  searchResults: [],
  selectedPlace: null,
  loading: false,
  error: null,
  mockData: initialMockPlaces, // Mock data managed in Redux state
};

const placesSlice = createSlice({
  name: 'places',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedPlace: (state, action) => {
      state.selectedPlace = action.payload;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.searchQuery = '';
    },
    // Mock data management actions
    addMockPlace: (state, action) => {
      const newPlace = {
        place_id: `mock_${Date.now()}`,
        ...action.payload,
      };
      state.mockData.push(newPlace);
    },
    updateMockPlace: (state, action) => {
      const { place_id, data } = action.payload;
      const index = state.mockData.findIndex(p => p.place_id === place_id);
      if (index !== -1) {
        state.mockData[index] = { ...state.mockData[index], ...data };
      }
    },
    deleteMockPlace: (state, action) => {
      const place_id = action.payload;
      state.mockData = state.mockData.filter(p => p.place_id !== place_id);
    },
    resetMockData: (state) => {
      state.mockData = initialMockPlaces;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchPlaces.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchPlaces.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchPlaces.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setSearchQuery,
  setSelectedPlace,
  clearSearchResults,
  addMockPlace,
  updateMockPlace,
  deleteMockPlace,
  resetMockData,
} = placesSlice.actions;

export default placesSlice.reducer;