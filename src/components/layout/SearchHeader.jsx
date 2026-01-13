// src/components/layout/SearchHeader.jsx
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { searchPlaces, setSearchQuery } from '../../features/places/placesSlice';
import debounce from 'lodash/debounce';

const { Search } = Input;

const SearchHeader = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.places);
  const [value, setValue] = useState('');

  // Debounced search function (waits 300ms after user stops typing)
  const debouncedSearch = debounce((searchValue) => {
    if (searchValue.length >= 2) {
      dispatch(setSearchQuery(searchValue));
      dispatch(searchPlaces(searchValue));
    }
  }, 300);

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, []);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    
    if (newValue) {
      debouncedSearch(newValue);
    }
  };

  return (
    <Search
      placeholder="Search places in Bandung..."
      value={value}
      onChange={handleChange}
      prefix={<SearchOutlined />}
      size="large"
      loading={loading}
      allowClear
      className="search-input"
    />
  );
};

export default SearchHeader;