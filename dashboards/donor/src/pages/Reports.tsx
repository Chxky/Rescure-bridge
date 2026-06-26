import React from 'react';
import { Card, Typography, Button, Table } from 'antd';
import { FilePdfOutlined, DownloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Reports: React.FC = () => {
  const columns = [
    { title: 'Report Name', dataIndex: 'name', key: 'name', render: (text: string) => <Text strong><FilePdfOutlined style={{ color: '#D32F2F', marginRight: 8 }} />{text}</Text> },
    { title: 'Date Generated', dataIndex: 'date', key: 'date' },
    { title: 'Blockchain Verified', dataIndex: 'verified', key: 'verified', render: () => <Text type="success" strong>Yes</Text> },
    { title: 'Action', key: 'action', render: () => <Button type="primary" icon={<DownloadOutlined />} style={{ background: '#0A192F', borderColor: '#0A192F' }}>Download PDF</Button> }
  ];

  const data = [
    { key: '1', name: 'Q2 2026 Aid Allocation Summary', date: '2026-06-25' },
    { key: '2', name: 'Cyclone Idai Impact Assessment', date: '2026-06-24' },
    { key: '3', name: 'Chimanimani Infrastructure Audit', date: '2026-06-20' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <Title level={2} style={{ margin: 0, color: '#0A192F' }}>Official Compliance Reports</Title>
          <Text type="secondary" style={{ fontSize: 16 }}>Download highly transparent, blockchain-verified impact reports for your donors.</Text>
        </div>
        <Button type="primary" size="large" icon={<DownloadOutlined />} style={{ background: '#D4AF37', borderColor: '#D4AF37', color: '#0A192F', fontWeight: 700 }}>
          Export Full Master Report
        </Button>
      </div>

      <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Table columns={columns} dataSource={data} pagination={false} />
      </Card>
    </div>
  );
};

export default Reports;
