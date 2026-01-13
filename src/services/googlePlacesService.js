// src/services/googlePlacesService.js
import { store } from '../app/store';
import { isGoogleMapsLoaded } from '../utils/loadGoogleMaps';

let autocompleteService = null;
let placesService = null;
let geocoder = null;

// Check if we should use mock data
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';
const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

// Log configuration on startup
console.log('🔧 Google Places Service Configuration:');
console.log('  - Use Mock Data:', USE_MOCK_DATA);
console.log('  - API Key Present:', !!API_KEY);

// Initialize Google Maps services
export const initializeServices = (map) => {
  if (USE_MOCK_DATA) {
    console.log('🎭 Using mock data from Redux state - No API calls will be made');
    return;
  }

  if (!isGoogleMapsLoaded()) {
    console.error('❌ Google Maps API not loaded. Check your API key.');
    return;
  }

  try {
    autocompleteService = new window.google.maps.places.AutocompleteService();
    placesService = new window.google.maps.places.PlacesService(map || document.createElement('div'));
    geocoder = new window.google.maps.Geocoder();
    console.log('✅ Google Maps services initialized successfully');
  } catch (error) {
    console.error('❌ Error initializing Google Maps services:', error);
  }
};

// Auto-initialize if not using mock data and API is available
if (!USE_MOCK_DATA && isGoogleMapsLoaded()) {
  initializeServices();
}

// Get mock places from Redux state
const getMockPlacesFromState = () => {
  const state = store.getState();
  return state.places.mockData || [];
};

// Search places using Autocomplete or mock data from Redux
export const searchPlaces = (input) => {
  return new Promise((resolve, reject) => {
    // Use mock data from Redux state if enabled OR if API not available
    if (USE_MOCK_DATA || !isGoogleMapsLoaded()) {
      setTimeout(() => {
        if (!input || input.length < 2) {
          resolve([]);
          return;
        }

        const mockPlaces = getMockPlacesFromState();
        const lowerQuery = input.toLowerCase();
        
        const results = mockPlaces.filter((place) => {
          return (
            place.description.toLowerCase().includes(lowerQuery) ||
            place.structured_formatting.main_text.toLowerCase().includes(lowerQuery) ||
            place.structured_formatting.secondary_text.toLowerCase().includes(lowerQuery)
          );
        });
        
        console.log(`🔍 Mock search for "${input}": ${results.length} results`);
        resolve(results);
      }, 300); // Simulate network delay
      return;
    }

    // Initialize services if not already done
    if (!autocompleteService) {
      initializeServices();
    }

    // Use real Google API
    if (!autocompleteService) {
      const errorMsg = 'Google Autocomplete service not initialized. Check your API key.';
      console.error('❌', errorMsg);
      reject(new Error(errorMsg));
      return;
    }

    if (!input || input.length < 2) {
      resolve([]);
      return;
    }

    console.log(`🌍 Real API search for "${input}"`);
    
    autocompleteService.getPlacePredictions(
      {
        input,
        componentRestrictions: { country: 'id' }, // Restrict to Indonesia (change as needed)
      },
      (predictions, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK) {
          console.log(`✅ Found ${predictions?.length || 0} results`);
          
          // Convert predictions to match mock data format
          const formattedResults = predictions.map(pred => ({
            ...pred,
            name: pred.structured_formatting?.main_text || pred.description,
          }));
          
          resolve(formattedResults);
        } else if (status === window.google.maps.places.PlacesServiceStatus.ZERO_RESULTS) {
          console.log('ℹ️ No results found');
          resolve([]);
        } else {
          console.error('❌ Places API error:', status);
          reject(new Error(`Places API error: ${status}`));
        }
      }
    );
  });
};

// Get place details from Redux state or Google API
export const getPlaceDetails = (placeId) => {
  return new Promise((resolve, reject) => {
    // Use mock data from Redux state if enabled OR if API not available
    if (USE_MOCK_DATA || !isGoogleMapsLoaded()) {
      setTimeout(() => {
        const mockPlaces = getMockPlacesFromState();
        const place = mockPlaces.find(p => p.place_id === placeId);
        
        if (place) {
          console.log(`📍 Mock place details for: ${place.name}`);
          resolve(place);
        } else {
          console.error(`❌ Place not found in mock data: ${placeId}`);
          reject(new Error(`Place not found in Redux state for ID: ${placeId}`));
        }
      }, 200);
      return;
    }

    // Initialize services if not already done
    if (!placesService) {
      initializeServices();
    }

    // Use real Google API
    if (!placesService) {
      const errorMsg = 'Google Places service not initialized';
      console.error('❌', errorMsg);
      reject(new Error(errorMsg));
      return;
    }

    console.log(`🌍 Fetching real place details for: ${placeId}`);
    
    placesService.getDetails(
      {
        placeId,
        fields: [
          'name',
          'formatted_address',
          'geometry',
          'place_id',
          'photos',
          'rating',
          'user_ratings_total',
          'types',
          'formatted_phone_number',
          'opening_hours',
          'website',
        ],
      },
      (place, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK) {
          console.log(`✅ Got place details: ${place.name}`);
          resolve(place);
        } else {
          console.error('❌ Place details error:', status);
          reject(new Error(`Place details error: ${status}`));
        }
      }
    );
  });
};

// Geocode address
export const geocodeAddress = (address) => {
  return new Promise((resolve, reject) => {
    if (USE_MOCK_DATA || !isGoogleMapsLoaded()) {
      // Mock geocoding - return default Bandung location
      resolve({
        geometry: {
          location: {
            lat: () => -6.9175,
            lng: () => 107.6191,
          },
        },
      });
      return;
    }

    // Initialize services if not already done
    if (!geocoder) {
      initializeServices();
    }

    if (!geocoder) {
      const errorMsg = 'Geocoder not initialized';
      console.error('❌', errorMsg);
      reject(new Error(errorMsg));
      return;
    }

    geocoder.geocode({ address }, (results, status) => {
      if (status === 'OK') {
        console.log(`✅ Geocoded: ${address}`);
        resolve(results[0]);
      } else {
        console.error('❌ Geocoding error:', status);
        reject(new Error(`Geocoding error: ${status}`));
      }
    });
  });
};

export default {
  initializeServices,
  searchPlaces,
  getPlaceDetails,
  geocodeAddress,
};