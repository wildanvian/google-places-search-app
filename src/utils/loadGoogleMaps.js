// src/utils/loadGoogleMaps.js

let isLoading = false;
let isLoaded = false;

/**
 * Dynamically loads the Google Maps JavaScript API
 * @returns {Promise<void>}
 */
export const loadGoogleMapsScript = () => {
  return new Promise((resolve, reject) => {
    // Check if we should use mock data
    const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';
    const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    // If using mock data, don't load the script
    if (USE_MOCK_DATA) {
      console.log('ℹ️ Mock data mode - Google Maps API not loaded');
      resolve();
      return;
    }

    // If no API key, don't load
    if (!API_KEY) {
      console.warn('⚠️ No Google Maps API key provided. Using mock data.');
      resolve();
      return;
    }

    // If already loaded
    if (window.google && window.google.maps) {
      console.log('ℹ️ Google Maps API already loaded');
      resolve();
      return;
    }

    // If currently loading
    if (isLoading) {
      console.log('ℹ️ Google Maps API is loading...');
      // Wait for it to finish
      const checkLoaded = setInterval(() => {
        if (window.google && window.google.maps) {
          clearInterval(checkLoaded);
          resolve();
        }
      }, 100);
      return;
    }

    // Start loading
    isLoading = true;
    console.log('🌍 Loading Google Maps API...');

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&libraries=places`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      isLoading = false;
      isLoaded = true;
      console.log('✅ Google Maps API loaded successfully');
      resolve();
    };

    script.onerror = (error) => {
      isLoading = false;
      console.error('❌ Failed to load Google Maps API:', error);
      console.error('   Check your API key and internet connection');
      reject(new Error('Failed to load Google Maps API'));
    };

    document.head.appendChild(script);
  });
};

/**
 * Check if Google Maps API is available
 * @returns {boolean}
 */
export const isGoogleMapsLoaded = () => {
  return !!(window.google && window.google.maps && window.google.maps.places);
};

/**
 * Get the loading status
 * @returns {object}
 */
export const getLoadingStatus = () => {
  return {
    isLoading,
    isLoaded,
    isAvailable: isGoogleMapsLoaded(),
  };
};