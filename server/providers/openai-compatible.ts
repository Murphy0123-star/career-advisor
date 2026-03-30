// ============================================
// OpenAI 兼容 Provider
// 支持：阿里云百炼 (DashScope)、OpenAI、DeepSeek
//       月之暗面 (Moonshot)、Ollama 等
// ============================================

import OpenAI from 'openai'
import type { LLMProvider, LLMMessage, LLMConfig } from './base.js'

export class OpenAICompatibleProvider implements LLMProvider {
  readonly id: string
  readonly name: string

  constructor(id: string, name: string) {
    this.id = id
    this.name = name
  }

  async chat(messages: LLMMessage[], config: LLMConfig): Promise<string> {
    const client = new OpenAI({
      apiKey: config.apiKey,
      baseURL: config.baseURL,
    })

    const response = await client.chat.completions.create({
      model: config.model,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
      temperature: config.temperature ?? 0.7,
      max_tokens: config.maxTokens ?? 4096,
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error('LLM 返回了空响应')
    }
    return content
  }

  async chatStream(
    messages: LLMMessage[],
    config: LLMConfig,
    onChunk: (chunk: string) => void
  ): Promise<string> {
    const client = new OpenAI({
      apiKey: config.apiKey,
      baseURL: config.baseURL,
    })

    const stream = await client.chat.completions.create({
      model: config.model,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
      temperature: config.temperature ?? 0.7,
      max_tokens: config.maxTokens ?? 4096,
      stream: true,
    })

    let fullText = ''
    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content || ''
      if (delta) {
        fullText += delta
        onChunk(delta)
      }
    }
    return fullText
  }
}

// ========== 预置 Provider 实例 ==========

/** 阿里云百炼 (DashScope) — 默认 */
export const dashscopeProvider = new OpenAICompatibleProvider(
  'dashscope',
  '阿里云百炼 (DashScope)'
)

/** OpenAI */
export const openaiProvider = new OpenAICompatibleProvider(
  'openai',
  'OpenAI'
)

/** DeepSeek */
export const deepseekProvider = new OpenAICompatibleProvider(
  'deepseek',
  'DeepSeek'
)

/** Moonshot (月之暗面) */
export const moonshotProvider = new OpenAICompatibleProvider(
  'moonshot',
  '月之暗面 (Moonshot)'
)
