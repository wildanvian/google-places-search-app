// src/components/common/SearchResults.jsx
import { useSelector, useDispatch } from 'react-redux';
import { List, Empty, Spin, Typography } from 'antd';
import { EnvironmentOutlined, StarFilled } from '@ant-design/icons';
import { setSelectedPlace } from '../../features/places/placesSlice';
import { setMapCenter, setMarkers } from '../../features/map/mapSlice';

const { Text } = Typography;

const SearchResults = () => {
  const dispatch = useDispatch();
  const { searchResults, loading, searchQuery } = useSelector((state) => state.places);

  const handlePlaceClick = (place) => {
    // Set selected place
    dispatch(setSelectedPlace(place));
    
    // Update map center
    const { lat, lng } = place.geometry.location;
    dispatch(setMapCenter({ lat, lng }));
    
    // Add marker to map
    dispatch(setMarkers([{
      id: place.place_id,
      position: { lat, lng },
      label: place.name,
    }]));
  };

  if (loading) {
    return (
      <div className="results-loading">
        <Spin size="large" tip="Searching..." />
      </div>
    );
  }

  if (!searchQuery) {
    return (
      <div className="results-empty">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="Search for places in Bandung"
        >
          <Text type="secondary">
            Try: "Gedung Sate", "Trans Studio", or "Braga"
          </Text>
        </Empty>
      </div>
    );
  }

  if (searchResults.length === 0) {
    return (
      <div className="results-empty">
        <Empty description={`No results for "${searchQuery}"`} />
      </div>
    );
  }

  return (
    <div className="search-results">
      <div className="results-header">
        <Text strong>Results ({searchResults.length})</Text>
      </div>
      <List
        dataSource={searchResults}
        renderItem={(place) => (
          <List.Item 
            key={place.place_id}
            className="result-item"
            onClick={() => handlePlaceClick(place)}
          >
            <List.Item.Meta
              avatar={<EnvironmentOutlined style={{ fontSize: 20, color: '#1890ff' }} />}
              title={place.structured_formatting.main_text}
              description={
                <div>
                  <div>{place.structured_formatting.secondary_text}</div>
                  {place.rating && (
                    <div style={{ marginTop: 4 }}>
                      <StarFilled style={{ color: '#faad14', fontSize: 12 }} />
                      <Text type="secondary" style={{ marginLeft: 4, fontSize: 12 }}>
                        {place.rating}
                      </Text>
                    </div>
                  )}
                </div>
              }
            />
          </List.Item>
        )}
      />
    </div>
  );
};

export default SearchResults;