import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, Progress, Button, List, Tag, message, Typography } from 'antd'
import { RocketOutlined, ClearOutlined, ThunderboltOutlined } from '@ant-design/icons'
import * as api from '../api/kb'

const { Title, Text } = Typography

const CacheManagerPage: React.FC = () => {
    const [status, setStatus] = useState<any>({})
    const [loading, setLoading] = useState(false)

    const fetchStatus = async () => {
        setLoading(true)
        try {
            const res = await api.getCacheStatus()
            setStatus(res)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchStatus()
    }, [])

    const handleFlush = async () => {
        await api.flushCache()
        message.success('缓存已成功清理')
        fetchStatus()
    }

    return (
        <div style={{ padding: '20px' }}>
            <Row gutter={16}>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="缓存命中率"
                            value={status.hit_rate * 100}
                            precision={2}
                            valueStyle={{ color: '#3f8600' }}
                            prefix={<ThunderboltOutlined />}
                            suffix="%"
                        />
                        <Progress percent={status.hit_rate * 100} status="active" showInfo={false} strokeColor="#52c41a" />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic title="已使用内存" value={status.used_memory_human || '0B'} prefix={<RocketOutlined />} />
                        <Text type="secondary">基于 Redis 运行内存监控</Text>
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic title="缓存条目总数" value={status.total_keys || 0} />
                        <Button
                            type="primary"
                            danger
                            icon={<ClearOutlined />}
                            style={{ marginTop: 16 }}
                            onClick={() => Modal.confirm({
                                title: '确认清理所有缓存？',
                                content: '这可能会暂时增加数据库查询压力。',
                                onOk: handleFlush
                            })}
                        >
                            一键清理缓存
                        </Button>
                    </Card>
                </Col>
            </Row>

            <Card title="智能缓存策略状态" style={{ marginTop: 20 }}>
                <List
                    itemLayout="horizontal"
                    dataSource={[
                        { title: 'L1 (Memory) 状态', status: '运行中', detail: '已承载 20% 多频访问' },
                        { title: 'L2 (Redis) 状态', status: '运行中', detail: '已承载 80% 持久化缓存' },
                        { title: '智能预测预热', status: '已开启', detail: '每 10 分钟自动预热热点数据' },
                    ]}
                    renderItem={(item) => (
                        <List.Item>
                            <List.Item.Meta
                                title={item.title}
                                description={item.detail}
                            />
                            <Tag color="green">{item.status}</Tag>
                        </List.Item>
                    )}
                />
            </Card>
        </div>
    )
}

import { Modal } from 'antd'
export default CacheManagerPage
