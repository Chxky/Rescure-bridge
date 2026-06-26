import React, { useState } from 'react';
import { Layout, Menu, Button, Input, Card, Space, Avatar } from 'antd';
import { AlertOutlined, EnvironmentOutlined, AppstoreOutlined, GlobalOutlined, LockOutlined, UserOutlined } from '@ant-design/icons';
import Evacuations from './pages/Evacuations';
import DamageMap from './pages/DamageMap';
import Warnings from './pages/Warnings';
import 'leaflet/dist/leaflet.css';
import './App.css';

const { Header, Content, Sider, Footer } = Layout;

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasConsented, setHasConsented] = useState(false);
  const [selectedKey, setSelectedKey] = useState('1');

  const handleLogin = () => {
    if (!hasConsented) {
      alert("You must consent to the Data Protection Act to proceed.");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      setIsLoading(false);
    }, 1500);
  };

  if (!isAuthenticated) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        width: '100vw',
        backgroundImage: 'linear-gradient(rgba(10, 25, 47, 0.8), rgba(10, 25, 47, 0.9)), url("https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        margin: 0,
        padding: 0
      }}>
        <Card style={{ width: 450, textAlign: 'center', borderRadius: 16, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Flag_of_Zimbabwe.svg/512px-Flag_of_Zimbabwe.svg.png" alt="Zimbabwe Flag" style={{ width: 90, marginBottom: 20, borderRadius: 4, border: '1px solid #ddd' }} />
          <h2 style={{ color: '#0A192F', marginBottom: 5, fontWeight: 700, fontSize: '28px' }}>Government of Zimbabwe</h2>
          <h3 style={{ color: '#666', marginBottom: 30, fontWeight: 400, fontSize: '18px' }}>Civil Protection Portal</h3>
          
          <Input size="large" placeholder="Phone Number or Officer ID" prefix={<UserOutlined />} style={{ marginBottom: 15, height: '50px', fontSize: '16px' }} />
          <Input.Password size="large" placeholder="Secure Password" prefix={<LockOutlined />} style={{ marginBottom: 20, height: '50px', fontSize: '16px' }} />
          
          <div style={{ textAlign: 'left', marginBottom: 24 }}>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input type="checkbox" checked={hasConsented} onChange={(e) => setHasConsented(e.target.checked)} style={{ marginRight: 10, width: 18, height: 18 }} />
              <span style={{ fontSize: '13px', color: '#555', lineHeight: 1.4 }}>
                I consent to the processing of personal data in accordance with the <b>Zimbabwe Cyber and Data Protection Act (Chapter 11:22)</b>.
              </span>
            </label>
          </div>

          <Space direction="vertical" style={{ width: '100%' }} size="middle">
            <Button type="primary" size="large" block loading={isLoading} onClick={handleLogin} style={{ background: '#0A192F', borderColor: '#0A192F', height: '50px', fontSize: '18px', fontWeight: 600 }}>
              {isLoading ? 'Authenticating...' : 'Secure Login'}
            </Button>
            <Button size="large" block onClick={() => { setHasConsented(true); setTimeout(() => handleLogin(), 100); }} style={{ height: '50px', fontSize: '16px', fontWeight: 600 }}>
              1-Click Demo Access
            </Button>
          </Space>
        </Card>
        <div style={{ marginTop: 40, textAlign: 'center', color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
          <p style={{ margin: 5 }}>Licensed under Pardon Mahara Nextlytech</p>
          <p style={{ margin: 5 }}>Contact: +27 60 670 3346</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (selectedKey) {
      case '1': return <Evacuations />;
      case '2': return <DamageMap />;
      case '3': return <Warnings />;
      default: return <Evacuations />;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible style={{ background: '#0A192F' }}>
        <div className="logo" style={{ height: '32px', margin: '16px', color: '#D4AF37', fontWeight: 'bold', textAlign: 'center', fontSize: '18px' }}>
          RescueBridge
        </div>
        <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" onClick={(e) => setSelectedKey(e.key)} style={{ background: '#0A192F' }}>
          <Menu.Item key="1" icon={<AppstoreOutlined />}>Evacuations</Menu.Item>
          <Menu.Item key="2" icon={<EnvironmentOutlined />}>Damage Map</Menu.Item>
          <Menu.Item key="3" icon={<AlertOutlined />}>Warnings</Menu.Item>
        </Menu>
      </Sider>
      <Layout className="site-layout">
        <Header className="site-layout-background" style={{ padding: '0 24px', background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, color: '#0A192F', fontWeight: 700 }}>Department of Civil Protection Dashboard</h2>
          <Space size="large">
            <Button type="link" icon={<GlobalOutlined />} onClick={() => window.location.href='http://localhost:3001'} style={{ color: '#0A192F', fontWeight: 600 }}>
              National Donor Portal
            </Button>
            <Avatar src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Flag_of_Zimbabwe.svg/512px-Flag_of_Zimbabwe.svg.png" shape="square" />
            <span style={{ fontWeight: 600 }}>Admin Officer</span>
            <Button type="primary" danger onClick={() => setIsAuthenticated(false)}>Logout</Button>
          </Space>
        </Header>
        <Content style={{ margin: '0 16px' }}>
          <div className="site-layout-background" style={{ padding: 24, minHeight: 360, marginTop: 16 }}>
            {renderContent()}
          </div>
        </Content>
        <Footer style={{ textAlign: 'center', background: '#f0f2f5', color: '#666', padding: '12px 50px' }}>
          RescueBridge ©{new Date().getFullYear()} Licensed under Pardon Mahara Nextlytech | Contact: +27 60 670 3346
        </Footer>
      </Layout>
    </Layout>
  );
};

export default App;
