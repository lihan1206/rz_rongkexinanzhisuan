import React, { useState, useEffect } from 'react'
import { Card, Form, Input, Button, message, Typography, Space, Divider, Switch } from 'antd'
import { SettingOutlined, SaveOutlined, ReloadOutlined } from '@ant-design/icons'
import * as api from '../api/kb'

const { Title, Text } = Typography

const ConfigPage: React.FC = () => {
    const [configs, setConfigs] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [form] = Form.useForm()

    const fetchConfigs = async () => {
        setLoading(true)
        try {
            const res = await api.getConfigs()
            const data = (res as any)
            setConfigs(data)

            // Set form values
            const formValues: any = {}
            data.forEach((item: any) => {
                formValues[item.id] = item.value
            })
            form.setFieldsValue(formValues)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchConfigs()
    }, [])

    const onFinish = async (values: any) => {
        setLoading(true)
        try {
            for (const id in values) {
                const config = configs.find((c: any) => c.id === parseInt(id))
                if (config && config.value !== values[id]) {
                    await api.updateConfig(parseInt(id), { value: values[id] })
                }
            }
            message.success('配置已保存')
            fetchConfigs()
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '20px' }}>
            <Title level={3}><SettingOutlined /> 系统全局配置</Title>
            <Text type="secondary">配置融科信安智算一体机的运行参数与基础设置。</Text>

            <Card style={{ marginTop: 20 }}>
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                    initialValues={{}}
                >
                    {configs.map((config: any) => (
                        <Form.Item
                            key={config.id}
                            name={config.id.toString()}
                            label={config.description}
                            tooltip={config.key}
                        >
                            {config.key === 'enable_audit' ? (
                                <Switch checked={form.getFieldValue(config.id.toString()) === 'true'} onChange={(checked) => form.setFieldValue(config.id.toString(), checked ? 'true' : 'false')} />
                            ) : (
                                <Input prefix={<SettingOutlined />} />
                            )}
                        </Form.Item>
                    ))}

                    <Divider />

                    <Form.Item>
                        <Space>
                            <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading}>
                                保存配置
                            </Button>
                            <Button icon={<ReloadOutlined />} onClick={fetchConfigs}>
                                重置
                            </Button>
                        </Space>
                    </Form.Item>
                </Form>
            </Card>

            <Card title="核心提示" style={{ marginTop: 20, background: '#fff7e6', border: '1px solid #ffd591' }}>
                <Text type="warning">部分配置变更（如系统名称）可能需要重新加载页面生效。</Text>
            </Card>
        </div>
    )
}

export default ConfigPage
