import React from 'react';
import { Card, Statistic, Row, Col, Table, Typography, Button, Tag } from 'antd';
import { SendOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const columns = [
  { title: 'District', dataIndex: 'district', key: 'district', render: (text: string) => <Text strong>{text}</Text> },
  { title: 'Ward', dataIndex: 'ward', key: 'ward' },
  { title: 'Safe Zones', dataIndex: 'safeZones', key: 'safeZones' },
  { title: 'Total Evacuated', dataIndex: 'total', key: 'total' },
  { title: 'Vulnerable', dataIndex: 'vulnerable', key: 'vulnerable' },
  { title: 'Status', dataIndex: 'status', key: 'status', render: (text: string) => <Tag color={text === 'Active' ? 'error' : 'success'} style={{ padding: '4px 12px', borderRadius: 6, fontWeight: 600 }}>{text}</Tag> },
  { title: 'Action', key: 'action', render: () => <Button type="primary" size="small" style={{ background: '#0A192F', borderColor: '#0A192F' }}>Dispatch Heli</Button> }
];

const data = [
  { key: '1', district: 'Chimanimani', ward: 'Ward 12', safeZones: 'St Marys School', total: 450, vulnerable: 120, status: 'Active' },
  { key: '2', district: 'Chipinge', ward: 'Ward 5', safeZones: 'Community Hall', total: 300, vulnerable: 80, status: 'Active' },
];

const Evacuations: React.FC = () => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <Title level={2} style={{ margin: 0, color: '#0A192F' }}>Live Evacuation Status</Title>
          <Text type="secondary" style={{ fontSize: 16 }}>Command Center overview of active rescue operations.</Text>
        </div>
        <Button type="primary" icon={<SendOutlined />} size="large" style={{ background: '#D4AF37', borderColor: '#D4AF37', color: '#0A192F', fontWeight: 700 }}>
          Broadcast SMS Alert
        </Button>
      </div>

      <Row gutter={16} style={{ marginBottom: 32 }}>
        <Col span={8}>
          <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Statistic title="Total Evacuated" value={750} valueStyle={{ fontSize: 32, fontWeight: 700, color: '#0A192F' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Statistic title="Vulnerable Residents (AI Identified)" value={200} valueStyle={{ fontSize: 32, fontWeight: 700, color: '#D32F2F' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Statistic title="Active Evacuations" value={2} valueStyle={{ fontSize: 32, fontWeight: 700, color: '#F57C00' }} />
          </Card>
        </Col>
      </Row>

      <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Table columns={columns} dataSource={data} pagination={false} />
      </Card>
    </div>
  );
};

export default Evacuations;
