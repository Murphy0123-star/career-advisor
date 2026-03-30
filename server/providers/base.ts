// ============================================
// LLM Provider 抽象接口
// 所有 AI 模型接入都实现这个接口
// ============================================

export interface LLMMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface LLMConfig {
  apiKey: string
  baseURL: string
  model: string
  temperature?: number
  maxTokens?: number
}

export interface LLMProvider {
  /** 唯一标识 */
  readonly id: string
  /** 显示名称 */
  readonly name: string

  /** 发送聊天请求，返回完整文本 */
  chat(messages: LLMMessage[], config: LLMConfig): Promise<string>

  /** 流式聊天（可选实现，默认 fallback 到 chat） */
  chatStream?(
    messages: LLMMessage[],
    config: LLMConfig,
    onChunk: (chunk: string) => void
  ): Promise<string>
}
