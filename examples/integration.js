/**
 * 与 spring-vue-starter 指标接口联调示例。
 * 约定：GET /api/metrics 返回 { code: 0, data: [{ label, value, delta }] }
 * 本地联调时把 baseURL 指向脚手架后端（默认 http://localhost:8080）。
 */
import axios from 'axios'

const http = axios.create({ baseURL: import.meta.env?.VITE_API_BASE || 'http://localhost:8080' })

export async function fetchMetrics() {
  const { data } = await http.get('/api/metrics')
  if (data.code !== 0) throw new Error(data.message || '指标接口异常')
  return data.data
}
