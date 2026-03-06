import React, { useState } from 'react'
import { Card, Input, Button, List, Typography, Space, Tag, Empty } from 'antd'
import { SearchOutlined, RobotOutlined, ThunderboltOutlined } from '@ant-design/icons'
import * as api from '../api/kb'

const { Title, Text, Paragraph } = Typography

const SearchPage: React.FC = () => {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(false)
    const [isCached, setIsCached] = useState(false)

    const handleSearch = async () => {
        if (!query) return
        setLoading(true)
        try {
            // For demo, we use KB 1
            const res = await api.queryKB(1, query) as any
            setResults(res.results)
            setIsCached(res.is_cached)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '20px' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
                <Title level={2}><RobotOutlined /> 智能知识库检索</Title>
                <Paragraph type="secondary">基于融科信安智算一体机本地向量索引与多级缓存优化</Paragraph>
            </div>

            <Space.Compact style={{ width: '100%', marginBottom: 20 }}>
                <Input
                    size="large"
                    placeholder="请输入您想查询的知识内容..."
                    prefix={<SearchOutlined />}
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    onPressEnter={handleSearch}
                />
                <Button size="large" type="primary" onClick={handleSearch} loading={loading}>检索</Button>
            </Space.Compact>

            {isCached && (
                <Tag color="cyan" icon={<ThunderboltOutlined />} style={{ marginBottom: 16 }}>
                    本次查询来自缓存，响应速度提升 90%
                </Tag>
            )}

            <List
                loading={loading}
                dataSource={results}
                locale={{ emptyText: <Empty description="暂无检索结果，请尝试输入关键词" /> }}
                renderItem={(item: any) => (
                    <Card style={{ marginBottom: 16, borderLeft: '4px solid #1890ff' }} hoverable>
                        <Typography.Title level={4}>{item.title}</Typography.Title>
                        <Paragraph ellipsis={{ rows: 3, expandable: true }}>{item.content}</Paragraph>
                        <div style={{ marginTop: 10 }}>
                            <Tag color="blue">匹配度: {(item.score * 100).toFixed(0)}%</Tag>
                            <Text type="secondary">来源: 手册 A</Text>
                        </div>
                    </Card>
                )}
            />
        </div>
    )
}

export default SearchPage
