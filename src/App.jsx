// src/App.jsx
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { ConfigProvider } from 'antd';
import { store } from './app/store';
import AppLayout from './components/layout/AppLayout';
import { loadGoogleMapsScript } from './utils/loadGoogleMaps';
import './styles/main.scss';

function App() {
  useEffect(() => {
    // Load Google Maps API on app startup
    loadGoogleMapsScript()
      .then(() => {
        console.log('✅ App initialized');
      })
      .catch((error) => {
        console.error('❌ Failed to initialize app:', error);
      });
  }, []);

  return (
    <Provider store={store}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#1890ff',
            borderRadius: 6,
          },
        }}
      >
        <AppLayout />
      </ConfigProvider>
    </Provider>
  );
}

export default App;