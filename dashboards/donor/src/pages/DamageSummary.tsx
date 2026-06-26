import React from 'react';
import { Card, Typography, Button } from 'antd';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DownloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const data = [
  { name: 'Homes', minor: 400, moderate: 300, severe: 200, destroyed: 50 },
  { name: 'Bridges', minor: 10, moderate: 5, severe: 2, destroyed: 1 },
  { name: 'Roads (km)', minor: 100, moderate: 50, severe: 20, destroyed: 10 },
  { name: 'Crops (Ha)', minor: 1000, moderate: 800, severe: 500, destroyed: 300 },
];

const DamageSummary: React.FC = () => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <Title level={2} style={{ margin: 0, color: '#0A192F' }}>Aggregated Damage Summary</Title>
          <Text type="secondary" style={{ fontSize: 16 }}>Live data sourced from field officer verified assessments.</Text>
        </div>
        <Button type="primary" icon={<DownloadOutlined />} size="large" style={{ background: '#0A192F', borderColor: '#0A192F', fontWeight: 600 }}>
          Export PDF Briefing
        </Button>
      </div>
      
      <Card title={<Text strong style={{ fontSize: 18, color: '#0A192F' }}>Damage by Infrastructure Type</Text>} bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <BarChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: '#f0f2f5'}} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Legend iconType="circle" wrapperStyle={{ paddingTop: 20 }} />
              <Bar dataKey="minor" stackId="a" fill="#388E3C" radius={[0, 0, 0, 0]} />
              <Bar dataKey="moderate" stackId="a" fill="#F57C00" radius={[0, 0, 0, 0]} />
              <Bar dataKey="severe" stackId="a" fill="#D32F2F" radius={[0, 0, 0, 0]} />
              <Bar dataKey="destroyed" stackId="a" fill="#1A1A1A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};

export default DamageSummary;
