import React, { useState } from 'react';
import { Button, Form, Input, Select, Table, Modal, message, Typography, Tag, Card } from 'antd';
import { AlertOutlined, RobotOutlined } from '@ant-design/icons';

const { Option } = Select;
const { TextArea } = Input;
const { Title, Text } = Typography;

const Warnings: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    { title: 'Warning Title', dataIndex: 'title', key: 'title', render: (text: string) => <Text strong>{text}</Text> },
    { title: 'Severity', dataIndex: 'severity', key: 'severity', render: (text: string) => <Tag color={text === 'RED' ? 'error' : 'warning'} style={{ padding: '4px 12px', borderRadius: 6, fontWeight: 600 }}>{text}</Tag> },
    { title: 'Disaster Type', dataIndex: 'type', key: 'type' },
    { title: 'AI Recommendation', dataIndex: 'ai', key: 'ai', render: (text: string) => <Tag icon={<RobotOutlined />} color="purple">{text}</Tag> },
    { title: 'Issued At', dataIndex: 'issuedAt', key: 'issuedAt', render: (text: string) => <Text type="secondary">{text}</Text> },
  ];

  const data = [
    { key: '1', title: 'Cyclone Idai Approaching', severity: 'RED', type: 'Cyclone', ai: '98% Confidence: Evacuate Ward 12', issuedAt: '2026-06-23 02:00' },
    { key: '2', title: 'Save River Flooding', severity: 'AMBER', type: 'Flood', ai: '85% Confidence: Pre-position Boats', issuedAt: '2026-06-24 14:30' },
  ];

  const onFinish = () => {
    // We would normally send the form values to the backend here
    message.success('Warning Issued Successfully! Twilio SMS Broadcasts sent.');
    setIsModalVisible(false);
    form.resetFields();
  };

  const handleOk = () => {
    form.validateFields().then(() => {
      onFinish();
    });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <Title level={2} style={{ margin: 0, color: '#0A192F' }}>Early Warning & AI Triage Hub</Title>
          <Text type="secondary" style={{ fontSize: 16 }}>Manage citizen alerts and review AI-processed damage reports.</Text>
        </div>
        <Button type="primary" danger icon={<AlertOutlined />} size="large" onClick={() => setIsModalVisible(true)} style={{ fontWeight: 700 }}>
          Issue Regional Warning
        </Button>
      </div>

      <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Table columns={columns} dataSource={data} pagination={false} />
      </Card>

      <Modal title="Issue New Warning" open={isModalVisible} onOk={handleOk} onCancel={() => setIsModalVisible(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Warning Title" rules={[{ required: true }]}>
            <Input size="large" />
          </Form.Item>
          <Form.Item name="type" label="Disaster Type" rules={[{ required: true }]}>
            <Select size="large">
              <Option value="cyclone">Cyclone</Option>
              <Option value="flood">Flood</Option>
              <Option value="drought">Drought</Option>
              <Option value="disease_outbreak">Disease Outbreak</Option>
            </Select>
          </Form.Item>
          <Form.Item name="severity" label="Severity Level" rules={[{ required: true }]}>
            <Select size="large">
              <Option value="green">Green (Advisory)</Option>
              <Option value="amber">Amber (Prepare)</Option>
              <Option value="red">Red (Evacuate Immediately)</Option>
            </Select>
          </Form.Item>
          <Form.Item name="description" label="Description / Instructions" rules={[{ required: true }]}>
            <TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Warnings;
