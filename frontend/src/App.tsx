import { useState } from 'react'
import { Layout, Menu, theme, Button, Space, Typography } from 'antd'
import {
    DatabaseOutlined,
    RocketOutlined,
    SearchOutlined,
    BarChartOutlined,
    SettingOutlined,
    SafetyOutlined,
    UserOutlined,
    LogoutOutlined
} from '@ant-design/icons'
import { Routes, Route, useNavigate, useLocation, BrowserRouter } from 'react-router-dom'

import KnowledgeBasePage from './pages/KnowledgeBase'
import CacheManagerPage from './pages/CacheManager'
import SearchPage from './pages/Search'
import MonitorPage from './pages/Monitor'
import SecurityPage from './pages/Security'
import ConfigPage from './pages/Config'

const { Header, Content, Sider } = Layout
const { Text } = Typography

const AppContent = () => {
    const [collapsed, setCollapsed] = useState(false)
    const navigate = useNavigate()
    const location = useLocation()
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken()

    const menuItems = [
        { key: '/', icon: <DatabaseOutlined />, label: '知识库管理' },
        { key: '/cache', icon: <RocketOutlined />, label: '缓存管理' },
        { key: '/search', icon: <SearchOutlined />, label: '智能检索' },
        { key: '/monitor', icon: <BarChartOutlined />, label: '性能监控' },
        { key: '/security', icon: <SafetyOutlined />, label: '安全审计' },
        { key: '/config', icon: <SettingOutlined />, label: '系统配置' },
    ]

    return (
        <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
            <Sider
                collapsible
                collapsed={collapsed}
                onCollapse={(value) => setCollapsed(value)}
                theme="light"
                style={{ boxShadow: '2px 0 8px rgba(0,0,0,0.05)', position: 'relative', zIndex: 10 }}
            >
                <div style={{ height: 64, margin: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #1890ff 0%, #001529 100%)', borderRadius: 8, color: 'white', fontWeight: 'bold' }}>
                    {collapsed ? 'RK' : '融科信安智算一体机本地知识库缓存优化系统'}
                </div>
                <Menu
                    theme="light"
                    selectedKeys={[location.pathname]}
                    mode="inline"
                    items={menuItems}
                    onClick={({ key }) => navigate(key)}
                    style={{ borderRight: 0 }}
                />
            </Sider>
            <Layout>
                <Header style={{ padding: '0 24px', background: colorBgContainer, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
                    <Text strong style={{ fontSize: 18 }}>本地知识库缓存优化系统</Text>
                    <Space size="large">
                        <Space>
                            <UserOutlined />
                            <Text>管理员</Text>
                        </Space>
                        <Button type="link" icon={<LogoutOutlined />}>退出</Button>
                    </Space>
                </Header>
                <Content style={{ margin: '24px', overflow: 'initial' }}>
                    <div
                        style={{
                            padding: 24,
                            minHeight: 'calc(100vh - 112px)',
                            background: colorBgContainer,
                            borderRadius: borderRadiusLG,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                        }}
                    >
                        <Routes>
                            <Route path="/" element={<KnowledgeBasePage />} />
                            <Route path="/cache" element={<CacheManagerPage />} />
                            <Route path="/search" element={<SearchPage />} />
                            <Route path="/monitor" element={<MonitorPage />} />
                            <Route path="/security" element={<SecurityPage />} />
                            <Route path="/config" element={<ConfigPage />} />
                            <Route path="*" element={<KnowledgeBasePage />} />
                        </Routes>
                    </div>
                </Content>
            </Layout>
        </Layout>
    )
}

const App = () => (
    <BrowserRouter>
        <AppContent />
    </BrowserRouter>
)

export default App
