// ============================================
// Provider 注册中心
// 管理所有可用的 LLM Provider
// ============================================

import type { LLMProvider, LLMConfig } from './base.js'
import {
  dashscopeProvider,
  openaiProvider,
  deepseekProvider,
  moonshotProvider,
  OpenAICompatibleProvider,
} from './openai-compatible.js'

/** 预置的 Provider 默认配置 */
export interface ProviderPreset {
  provider: LLMProvider
  defaultBaseURL: string
  defaultModel: string
  models: string[]
}

const presets: Record<string, ProviderPreset> = {
  dashscope: {
    provider: dashscopeProvider,
    defaultBaseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    defaultModel: 'qwen-plus',
    models: ['qwen-turbo', 'qwen-plus', 'qwen-max', 'qwen-long'],
  },
  openai: {
    provider: openaiProvider,
    defaultBaseURL: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o',
    models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'gpt-3.5-turbo'],
  },
  deepseek: {
    provider: deepseekProvider,
    defaultBaseURL: 'https://api.deepseek.com',
    defaultModel: 'deepseek-chat',
    models: ['deepseek-chat', 'deepseek-reasoner'],
  },
  moonshot: {
    provider: moonshotProvider,
    defaultBaseURL: 'https://api.moonshot.cn/v1',
    defaultModel: 'moonshot-v1-8k',
    models: ['moonshot-v1-8k', 'moonshot-v1-32k', 'moonshot-v1-128k'],
  },
}

// 允许运行时注册自定义 Provider
const customProviders = new Map<string, ProviderPreset>()

export function registerProvider(id: string, preset: ProviderPreset) {
  customProviders.set(id, preset)
}

export function getPreset(providerId: string): ProviderPreset | undefined {
  return presets[providerId] || customProviders.get(providerId)
}

export function getAllPresets(): Record<string, { name: string; models: string[] }> {
  const result: Record<string, { name: string; models: string[] }> = {}
  for (const [id, preset] of Object.entries(presets)) {
    result[id] = { name: preset.provider.name, models: preset.models }
  }
  for (const [id, preset] of customProviders) {
    result[id] = { name: preset.provider.name, models: preset.models }
  }
  return result
}

/**
 * 根据前端传入的参数构建最终的 LLMConfig
 * 优先级：前端参数 > 环境变量 > preset 默认值
 */
export function resolveConfig(params: {
  providerId?: string
  apiKey?: string
  baseURL?: string
  model?: string
}): { provider: LLMProvider; config: LLMConfig } {
  const providerId = params.providerId || process.env.LLM_PROVIDER || 'dashscope'
  const preset = getPreset(providerId)

  if (!preset) {
    // 如果找不到预置，就当作自定义 OpenAI 兼容服务
    const provider = new OpenAICompatibleProvider(providerId, `Custom (${providerId})`)
    return {
      provider,
      config: {
        apiKey: params.apiKey || process.env.LLM_API_KEY || '',
        baseURL: params.baseURL || process.env.LLM_BASE_URL || '',
        model: params.model || process.env.LLM_MODEL || '',
      },
    }
  }

  return {
    provider: preset.provider,
    config: {
      apiKey: params.apiKey || process.env.LLM_API_KEY || '',
      baseURL: params.baseURL || process.env.LLM_BASE_URL || preset.defaultBaseURL,
      model: params.model || process.env.LLM_MODEL || preset.defaultModel,
    },
  }
}
