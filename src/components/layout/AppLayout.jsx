// src/components/layout/AppLayout.jsx
import { useState } from 'react';
import { Layout, Button, Drawer, Tag } from 'antd';
import { DatabaseOutlined, MenuOutlined } from '@ant-design/icons';
import SearchHeader from './SearchHeader';
import SearchResults from '../common/SearchResults';
import MockMapView from '../map/MockMapView';
import SimpleMockManager from '../common/SimpleMockManager';

const { Header, Sider, Content } = Layout;

const AppLayout = () => {
  const [managerVisible, setManagerVisible] = useState(false);
  const [mobileDrawerVisible, setMobileDrawerVisible] = useState(false);

  const useMockData = import.meta.env.VITE_USE_MOCK_DATA === 'true';
  const hasApiKey = !!import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <Button
          className="mobile-menu-btn"
          icon={<MenuOutlined />}
          onClick={() => setMobileDrawerVisible(true)}
        />
        
        <div className="app-logo">
          <span className="logo-icon">📍</span>
          <span className="logo-text">Places Search</span>
          {useMockData && (
            <Tag color="purple" style={{ marginLeft: 8 }}>Mock</Tag>
          )}
          {!useMockData && hasApiKey && (
            <Tag color="green" style={{ marginLeft: 8 }}>Live API</Tag>
          )}
        </div>
        
        <SearchHeader />
        
        {useMockData && (
          <Button 
            className="manage-data-btn"
            icon={<DatabaseOutlined />}
            onClick={() => setManagerVisible(true)}
          >
            <span className="btn-text">Manage</span>
          </Button>
        )}
      </Header>

      <Layout className="app-body">
        {/* Desktop Sidebar */}
        <Sider width={380} className="app-sider desktop-only">
          <SearchResults />
        </Sider>

        {/* Mobile Drawer */}
        <Drawer
          title="Search Results"
          placement="left"
          onClose={() => setMobileDrawerVisible(false)}
          open={mobileDrawerVisible}
          width={320}
          className="mobile-drawer"
        >
          <SearchResults />
        </Drawer>

        <Content className="app-content">
          <MockMapView />
        </Content>
      </Layout>

      {useMockData && (
        <SimpleMockManager
          visible={managerVisible}
          onClose={() => setManagerVisible(false)}
        />
      )}
    </Layout>
  );
};

export default AppLayout;