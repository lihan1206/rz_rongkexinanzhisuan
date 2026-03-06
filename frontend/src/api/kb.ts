import request from './request'

export const getKBs = () => request.get('/knowledge/')
export const createKB = (data: any) => request.post('/knowledge/', data)
export const deleteKB = (id: number) => request.delete(`/knowledge/${id}`)
export const queryKB = (id: number, q: string) => request.get(`/knowledge/${id}/query`, { params: { q } })

export const getCacheStatus = () => request.get('/cache/status')
export const flushCache = (pattern?: string) => request.post('/cache/flush', {}, { params: { pattern } })

export const getMetrics = () => request.get('/monitor/metrics')

export const getAuditLogs = () => request.get('/audit/')
export const getConfigs = () => request.get('/config/')
export const updateConfig = (id: number, data: { value: string }) => request.put(`/config/${id}`, data)
