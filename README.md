# 📍 Google Places Search App

A modern, responsive React application for searching places using Google Places API with Redux state management and Ant Design UI components.

![React](https://img.shields.io/badge/React-18.2-blue)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.0-purple)
![Vite](https://img.shields.io/badge/Vite-5.0-yellow)
![Ant Design](https://img.shields.io/badge/Ant_Design-5.12-red)

## ✨ Features

- 🔍 **Smart Autocomplete Search** - Debounced search with live suggestions
- 🗺️ **Interactive Map** - Visual display of search results with markers
- 💾 **Redux State Management** - Centralized state with Redux Toolkit
- 🎭 **Mock Data Fallback** - Works without API key using mock data
- 📱 **Fully Responsive** - Mobile-first design with drawer navigation
- 🎨 **Modern UI** - Clean interface with Ant Design components
- ⚡ **Fast Performance** - Built with Vite for lightning-fast HMR
- 🔧 **Easy API Switch** - Toggle between mock and real API with one variable

## 🚀 Quick Start

### Prerequisites

- Node.js 14+ and npm
- (Optional) Google Maps API key for real data

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/google-places-search-app.git

# Navigate to project directory
cd google-places-search-app

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

The app will open at `http://localhost:3000` 🎉

## 📦 Tech Stack

- **Frontend Framework:** React 18.2
- **Build Tool:** Vite 5.0
- **State Management:** Redux Toolkit 2.0 with Redux Thunk
- **UI Library:** Ant Design 5.12
- **Styling:** SCSS with mobile-first approach
- **API:** Google Places API (with mock data fallback)

## 🔧 Configuration

### Using Mock Data (Default)

No configuration needed! The app works out of the box with mock data.

### Using Real Google Places API

1. Get API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Enable **Maps JavaScript API** and **Places API**
3. Update `.env`:
   ```env
   VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
   VITE_USE_MOCK_DATA=false
   ```
4. Restart the dev server

## 📁 Project Structure

```
src/
├── app/
│   └── store.js                 # Redux store configuration
├── features/
│   ├── places/
│   │   └── placesSlice.js       # Places state & mock data
│   └── map/
│       └── mapSlice.js          # Map state management
├── components/
│   ├── layout/
│   │   ├── AppLayout.jsx        # Main layout
│   │   ├── SearchHeader.jsx     # Search autocomplete
│   │   └── Sidebar.jsx          # Results sidebar
│   ├── common/
│   │   ├── SearchResults.jsx    # Results list
│   │   └── SimpleMockManager.jsx # Mock data management
│   └── map/
│       └── MockMapView.jsx      # Map visualization
├── services/
│   └── googlePlacesService.js   # API integration
├── utils/
│   └── loadGoogleMaps.js        # Dynamic API loader
└── styles/
    └── main.scss                # Global styles
```

## 🎯 Key Features Explained

### State Management
- Uses Redux Toolkit for efficient state management
- `createAsyncThunk` for async operations (Redux Thunk)
- Mock data stored in Redux state (not static files)
- All search queries and results persisted in state

### Smart API Integration
- Automatically switches between mock and real API
- Graceful fallback when API unavailable
- Console logging for debugging
- Visual indicators (Mock/Live API tags)

### Responsive Design
- Desktop: Full sidebar with results
- Tablet/Mobile: Drawer navigation
- Touch-friendly UI elements
- Optimized for all screen sizes

### Mock Data Management
- 8 realistic Bandung locations
- Add/delete places through UI
- Reset to default anytime
- Managed entirely in Redux state

## 🧪 Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Build
npm run build        # Build for production

# Preview
npm run preview      # Preview production build
```

## 📱 Mobile Support

The app is fully responsive with:
- Hamburger menu for mobile navigation
- Touch-optimized controls
- Responsive map canvas
- Mobile-first SCSS architecture

## 📖 Documentation

- [README.md](README.md) - Detailed setup instructions
- [.env.example](.env.example) - Environment variables template

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/your-profile)
