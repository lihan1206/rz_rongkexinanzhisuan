import React, { useState, useEffect } from 'react'
import { Card, Table, Tag, Typography, Space, Timeline } from 'antd'
import { SafetyCertificateOutlined, HistoryOutlined } from '@ant-design/icons'
import * as api from '../api/kb'

const { Title, Text } = Typography

const SecurityPage: React.FC = () => {
    const [logs, setLogs] = useState([])
    const [loading, setLoading] = useState(false)

    const fetchLogs = async () => {
        setLoading(true)
        try {
            const res = await api.getAuditLogs()
            setLogs(res as any)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchLogs()
    }, [])

    const columns = [
        {
            title: '时间',
            dataIndex: 'timestamp',
            key: 'timestamp',
            render: (text: string) => new Date(text).toLocaleString()
        },
        {
            title: '操作员',
            dataIndex: 'username',
            key: 'username',
            render: (text: string) => <Tag color="blue">{text}</Tag>
        },
        {
            title: '操作内容',
            dataIndex: 'action',
            key: 'action',
        },
        {
            title: '详细信息',
            dataIndex: 'details',
            key: 'details',
            ellipsis: true,
        }
    ]

    return (
        <div style={{ padding: '0 20px' }}>
            <Title level={3}><SafetyCertificateOutlined /> 安全审计与访问日志</Title>
            <Text type="secondary" style={{ marginBottom: 20, display: 'block' }}>实时记录系统关键操作，确保数据安全可追溯。</Text>

            <Card>
                <Table
                    dataSource={logs}
                    columns={columns}
                    rowKey="id"
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            <Card title="最近安全事件" style={{ marginTop: 20 }}>
                <Timeline
                    items={logs.slice(0, 5).map((log: any) => ({
                        children: `${new Date(log.timestamp).toLocaleTimeString()} - ${log.username} 执行了 ${log.action}`,
                        color: log.action.includes('删除') ? 'red' : 'green'
                    }))}
                />
            </Card>
        </div>
    )
}

export default SecurityPage
