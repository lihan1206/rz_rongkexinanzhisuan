import React, { useState, useEffect } from 'react'
import { Table, Button, Space, Modal, Form, Input, Card, Tag, message } from 'antd'
import { PlusOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons'
import * as api from '../api/kb'

const KnowledgeBasePage: React.FC = () => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [form] = Form.useForm()

    const fetchData = async () => {
        setLoading(true)
        try {
            const res = await api.getKBs()
            setData(res as any)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleCreate = async (values: any) => {
        await api.createKB(values)
        message.success('创建成功')
        setIsModalOpen(false)
        form.resetFields()
        fetchData()
    }

    const handleDelete = (id: number) => {
        Modal.confirm({
            title: '确认删除知识库？',
            content: '此操作不可恢复，将删除该库下所有知识条目。',
            okText: '确认删除',
            okType: 'danger',
            cancelText: '取消',
            onOk: async () => {
                await api.deleteKB(id)
                message.success('删除成功')
                fetchData()
            },
        })
    }

    const columns = [
        { title: '名称', dataIndex: 'name', key: 'name' },
        { title: '描述', dataIndex: 'description', key: 'description' },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => (
                <Tag color={status === 'active' ? 'green' : 'blue'}>{status.toUpperCase()}</Tag>
            )
        },
        { title: '创建时间', dataIndex: 'created_at', key: 'created_at' },
        {
            title: '操作',
            key: 'action',
            render: (_: any, record: any) => (
                <Space size="middle">
                    <Button icon={<SearchOutlined />}>查看条目</Button>
                    <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)}>删除</Button>
                </Space>
            ),
        },
    ]

    return (
        <Card title="知识库管理" extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>新建知识库</Button>}>
            <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />

            <Modal title="新建知识库" open={isModalOpen} onOk={form.submit} onCancel={() => setIsModalOpen(false)}>
                <Form form={form} layout="vertical" onFinish={handleCreate}>
                    <Form.Item name="name" label="知识库名称" rules={[{ required: true, message: '请输入名称' }]}>
                        <Input placeholder="如：产品说明书" />
                    </Form.Item>
                    <Form.Item name="description" label="简单描述">
                        <Input.TextArea rows={4} placeholder="描述该知识库的用途..." />
                    </Form.Item>
                </Form>
            </Modal>
        </Card>
    )
}

export default KnowledgeBasePage
