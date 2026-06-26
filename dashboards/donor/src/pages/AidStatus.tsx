import React from 'react';
import { Card, Statistic, Row, Col, Table, Tag, Button, Typography } from 'antd';
import { DownloadOutlined, SafetyCertificateOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const columns = [
  { title: 'Package ID', dataIndex: 'packageId', key: 'packageId', render: (text: string) => <Text strong>{text}</Text> },
  { title: 'Contents', dataIndex: 'contents', key: 'contents' },
  { title: 'Destination', dataIndex: 'destination', key: 'destination' },
  { title: 'Status', dataIndex: 'status', key: 'status', render: (text: string) => <Tag color={text === 'Delivered' ? 'success' : 'processing'} style={{ padding: '4px 12px', borderRadius: 6, fontWeight: 600, fontSize: 14 }}>{text}</Tag> },
  { title: 'Blockchain Hash', dataIndex: 'hash', key: 'hash', render: (text: string) => <Tag icon={<SafetyCertificateOutlined />} color="default" style={{ fontFamily: 'monospace', fontSize: 13 }}>{text.substring(0,12)}...</Tag> },
  { title: 'Action', key: 'action', render: () => <Button type="link" style={{ fontWeight: 600 }}>Track Route</Button> }
];

const data = [
  { key: '1', packageId: 'RB-AID-101', contents: 'High-Energy Biscuits, Water', destination: 'Chimanimani Ward 12', status: 'Delivered', hash: 'e3b0c44298fc1c149afbf4c8' },
  { key: '2', packageId: 'RB-AID-102', contents: 'Medical Kits, Malaria Pills', destination: 'Chipinge Gen. Hospital', status: 'In Transit', hash: 'Pending Blockchain Sync' },
  { key: '3', packageId: 'RB-AID-103', contents: 'Heavy Duty Tents', destination: 'Mutare Evac Center', status: 'Delivered', hash: '8a9f4c3b2d1e0f6a5b4c3d2e' },
];

const AidStatus: React.FC = () => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <Title level={2} style={{ margin: 0, color: '#0A192F' }}>Live Aid Distribution</Title>
          <Text type="secondary" style={{ fontSize: 16 }}>Immutable tracking via regional nodes.</Text>
        </div>
        <Button type="primary" icon={<DownloadOutlined />} size="large" style={{ background: '#0A192F', borderColor: '#0A192F', fontWeight: 600 }}>
          Export Compliance Report
        </Button>
      </div>

      <Row gutter={16} style={{ marginBottom: 32 }}>
        <Col span={8}>
          <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Statistic title="Total Packages Dispatched" value={1500} valueStyle={{ fontSize: 32, fontWeight: 700, color: '#0A192F' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Statistic title="Successfully Delivered" value={1250} valueStyle={{ fontSize: 32, fontWeight: 700, color: '#388E3C' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Statistic title="In Transit / Pending" value={250} valueStyle={{ fontSize: 32, fontWeight: 700, color: '#F57C00' }} />
          </Card>
        </Col>
      </Row>

      <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Table columns={columns} dataSource={data} pagination={false} />
      </Card>
    </div>
  );
};

export default AidStatus;
