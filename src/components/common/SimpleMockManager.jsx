// src/components/common/SimpleMockManager.jsx
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Modal, 
  Button, 
  List, 
  Form, 
  Input, 
  InputNumber, 
  Space, 
  Popconfirm,
  message,
  Typography,
  Row,
  Col,
} from 'antd';
import { 
  PlusOutlined, 
  DeleteOutlined, 
  ReloadOutlined,
} from '@ant-design/icons';
import {
  addMockPlace,
  deleteMockPlace,
  resetMockData,
} from '../../features/places/placesSlice';

const { Text } = Typography;

const SimpleMockManager = ({ visible, onClose }) => {
  const dispatch = useDispatch();
  const mockData = useSelector((state) => state.places.mockData);
  const [form] = Form.useForm();

  const handleAddPlace = (values) => {
    const newPlace = {
      description: `${values.name}, ${values.address}`,
      structured_formatting: {
        main_text: values.name,
        secondary_text: values.address,
      },
      types: ['point_of_interest'],
      geometry: {
        location: {
          lat: values.lat,
          lng: values.lng,
        },
      },
      name: values.name,
      rating: values.rating || 0,
    };

    dispatch(addMockPlace(newPlace));
    message.success('Place added!');
    form.resetFields();
  };

  const handleDelete = (placeId) => {
    dispatch(deleteMockPlace(placeId));
    message.success('Place deleted!');
  };

  const handleReset = () => {
    dispatch(resetMockData());
    message.success('Reset to default!');
  };

  return (
    <Modal
      title="Manage Mock Data"
      open={visible}
      onCancel={onClose}
      width="90%"
      style={{ maxWidth: 700 }}
      footer={[
        <Popconfirm
          key="reset"
          title="Reset to default?"
          onConfirm={handleReset}
          okText="Yes"
          cancelText="No"
        >
          <Button icon={<ReloadOutlined />}>
            Reset
          </Button>
        </Popconfirm>,
        <Button key="close" type="primary" onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="large">
        {/* Add Form */}
        <div>
          <Text strong>Add New Place</Text>
          <Form
            form={form}
            layout="vertical"
            onFinish={handleAddPlace}
            style={{ marginTop: 16 }}
          >
            <Form.Item
              name="name"
              label="Place Name"
              rules={[{ required: true, message: 'Required' }]}
            >
              <Input placeholder="e.g., My Coffee Shop" />
            </Form.Item>

            <Form.Item
              name="address"
              label="Address"
              rules={[{ required: true, message: 'Required' }]}
            >
              <Input placeholder="e.g., Jl. Example No.123, Bandung" />
            </Form.Item>

            <Row gutter={[8, 8]}>
              <Col xs={24} sm={8}>
                <Form.Item
                  name="lat"
                  label="Latitude"
                  rules={[{ required: true }]}
                >
                  <InputNumber 
                    placeholder="-6.9175" 
                    step={0.0001} 
                    style={{ width: '100%' }} 
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={8}>
                <Form.Item
                  name="lng"
                  label="Longitude"
                  rules={[{ required: true }]}
                >
                  <InputNumber 
                    placeholder="107.6191" 
                    step={0.0001} 
                    style={{ width: '100%' }} 
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={8}>
                <Form.Item name="rating" label="Rating">
                  <InputNumber 
                    min={0} 
                    max={5} 
                    step={0.1} 
                    placeholder="4.5" 
                    style={{ width: '100%' }} 
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item>
              <Button type="primary" htmlType="submit" icon={<PlusOutlined />} block>
                Add Place
              </Button>
            </Form.Item>
          </Form>
        </div>

        {/* List */}
        <div>
          <Text strong>Current Places ({mockData.length})</Text>
          <List
            style={{ marginTop: 16, maxHeight: 300, overflow: 'auto' }}
            dataSource={mockData}
            renderItem={(place) => (
              <List.Item
                actions={[
                  <Popconfirm
                    key="delete"
                    title="Delete?"
                    onConfirm={() => handleDelete(place.place_id)}
                  >
                    <Button 
                      type="text" 
                      danger 
                      icon={<DeleteOutlined />}
                      size="small"
                    />
                  </Popconfirm>,
                ]}
              >
                <List.Item.Meta
                  title={<Text style={{ fontSize: 14 }}>{place.structured_formatting.main_text}</Text>}
                  description={
                    <Space direction="vertical" size={0}>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {place.structured_formatting.secondary_text}
                      </Text>
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        ⭐ {place.rating || 'N/A'}
                      </Text>
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        </div>
      </Space>
    </Modal>
  );
};

export default SimpleMockManager;