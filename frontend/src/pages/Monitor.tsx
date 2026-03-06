import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Typography, Space } from 'antd'
import ReactECharts from 'echarts-for-react'
import * as api from '../api/kb'

const { Title } = Typography

const MonitorPage: React.FC = () => {
    const [metrics, setMetrics] = useState<any>({})

    useEffect(() => {
        const fetchMetrics = async () => {
            const res = await api.getMetrics()
            setMetrics(res)
        }
        fetchMetrics()
        const timer = setInterval(fetchMetrics, 5000)
        return () => clearInterval(timer)
    }, [])

    const getOption = (title: string, value: string, color: string) => ({
        title: { text: title, left: 'center' },
        series: [
            {
                type: 'gauge',
                detail: { formatter: '{value}%', fontSize: 18 },
                data: [{ value: parseInt(value) || 0, name: '' }],
                axisLine: { lineStyle: { color: [[1, color]] } }
            }
        ]
    })

    return (
        <div style={{ padding: '20px' }}>
            <Title level={4}>系统实时性能监控</Title>
            <Row gutter={16}>
                <Col span={12}>
                    <Card title="CPU 负载">
                        <ReactECharts option={getOption('CPU', metrics.cpu, '#1890ff')} style={{ height: 300 }} />
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="内存占用">
                        <ReactECharts option={getOption('Memory', metrics.memory, '#52c41a')} style={{ height: 300 }} />
                    </Card>
                </Col>
            </Row>
            <Card title="吞吐量 & 延迟" style={{ marginTop: 20 }}>
                <Space size="large">
                    <Typography.Text strong>QPS: {metrics.qps || 0}</Typography.Text>
                    <Typography.Text strong>响应延迟 (P99): {metrics.io_wait || '0ms'}</Typography.Text>
                    <Typography.Text strong>数据库连接池: 24/100</Typography.Text>
                </Space>
            </Card>
        </div>
    )
}

export default MonitorPage
