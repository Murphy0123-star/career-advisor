// ============================================
// 前端 API 客户端
// 连接后端真实分析服务
// ============================================

import type { UserProfile, AnalysisResult } from '@/types'

/** 从 localStorage 获取用户配置的 LLM 设置 */
export function getLLMSettings(): {
  providerId: string
  apiKey: string
  baseURL: string
  model: string
} {
  return {
    providerId: localStorage.getItem('llm-provider') || 'dashscope',
    apiKey: localStorage.getItem('llm-api-key') || '',
    baseURL: localStorage.getItem('llm-base-url') || '',
    model: localStorage.getItem('llm-model') || '',
  }
}

export function saveLLMSettings(settings: {
  providerId: string
  apiKey: string
  baseURL: string
  model: string
}) {
  localStorage.setItem('llm-provider', settings.providerId)
  localStorage.setItem('llm-api-key', settings.apiKey)
  localStorage.setItem('llm-base-url', settings.baseURL)
  localStorage.setItem('llm-model', settings.model)
}

/** 获取可用 Provider 列表 */
export async function fetchProviders(): Promise<{
  providers: Record<string, { name: string; models: string[] }>
  defaultProvider: string
  hasEnvKey: boolean
}> {
  const res = await fetch('/api/providers')
  if (!res.ok) throw new Error('获取 Provider 列表失败')
  return res.json()
}

/** 测试 API 连接 */
export async function testConnection(settings: {
  providerId: string
  apiKey: string
  baseURL: string
  model: string
}): Promise<{ success: boolean; message?: string; error?: string }> {
  const res = await fetch('/api/test-connection', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings),
  })
  return res.json()
}

/** 执行职业分析 */
export async function analyzeCareer(
  profile: UserProfile,
  onProgress?: (stage: string, percent: number) => void
): Promise<AnalysisResult> {
  const settings = getLLMSettings()

  onProgress?.('正在连接 AI 服务...', 5)

  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      profile,
      providerId: settings.providerId,
      apiKey: settings.apiKey,
      baseURL: settings.baseURL,
      model: settings.model,
    }),
  })

  onProgress?.('AI 正在深度分析中...', 40)

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: '请求失败' }))
    throw new Error(err.error || '分析失败')
  }

  onProgress?.('正在生成分析报告...', 85)

  const data = await res.json()

  if (!data.success) {
    throw new Error(data.error || '分析失败')
  }

  onProgress?.('分析完成', 100)

  return data.data as AnalysisResult
}
