import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { UserOutlined, DeploymentUnitOutlined } from '@ant-design/icons';
import TeacherList from './components/TeacherList';
import PositionList from './components/PositionList';
import TeacherCreate from './components/TeacherCreate';

const { Header, Content, Sider } = Layout;

const App = () => {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider theme="dark">
          <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)', textAlign: 'center', color: '#fff', lineHeight: '32px' }}>
            HỆ THỐNG MERN
          </div>
          <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']}>
            <Menu.Item key="1" icon={<UserOutlined />}>
              <Link to="/">Giáo viên</Link>
            </Menu.Item>
            <Menu.Item key="2" icon={<DeploymentUnitOutlined />}>
              <Link to="/positions">Vị trí công tác</Link>
            </Menu.Item>
          </Menu>
        </Sider>
        
        <Layout>
          <Header style={{ background: '#fff', padding: 0, textAlign: 'center', fontSize: '20px', fontWeight: 'bold' }}>
            Quản Lý Thông Tin Giáo Viên
          </Header>
          <Content style={{ margin: '24px 16px', padding: 24, background: '#fff' }}>
            <Routes>
              <Route path="/" element={<TeacherList />} />
              <Route path="/positions" element={<PositionList />} />
              <Route path="/teachers/create" element={<TeacherCreate/>} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </BrowserRouter>
  );
};

export default App;