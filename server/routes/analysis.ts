// ============================================
// 分析 API 路由
// POST /api/analyze — 职业分析
// GET  /api/providers — 获取可用 Provider 列表
// POST /api/test-connection — 测试 API Key 连通性
// ============================================

import { Router, type Request, type Response } from 'express'
import { resolveConfig, getAllPresets } from '../providers/registry.js'
import { buildSystemPrompt, buildUserPrompt, type AnalysisInput } from '../prompts/career-analysis.js'

const router = Router()

/** GET /api/providers — 返回支持的 Provider 列表 */
router.get('/providers', (_req: Request, res: Response) => {
  res.json({
    providers: getAllPresets(),
    defaultProvider: process.env.LLM_PROVIDER || 'dashscope',
    hasEnvKey: !!process.env.LLM_API_KEY,
  })
})

/** POST /api/test-connection — 测试 API Key 是否可用 */
router.post('/test-connection', async (req: Request, res: Response) => {
  try {
    const { providerId, apiKey, baseURL, model } = req.body

    const { provider, config } = resolveConfig({ providerId, apiKey, baseURL, model })

    if (!config.apiKey) {
      res.status(400).json({ success: false, error: '未提供 API Key' })
      return
    }

    // 发送一个简单请求测试连通性
    const result = await provider.chat(
      [{ role: 'user', content: '请回复"连接成功"四个字' }],
      { ...config, maxTokens: 32 }
    )

    res.json({ success: true, message: result.trim(), model: config.model })
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: err.message || '连接失败',
    })
  }
})

/** POST /api/analyze — 执行职业分析 */
router.post('/analyze', async (req: Request, res: Response) => {
  try {
    const { profile, providerId, apiKey, baseURL, model } = req.body as {
      profile: AnalysisInput
      providerId?: string
      apiKey?: string
      baseURL?: string
      model?: string
    }

    // 参数校验
    if (!profile || !profile.targetRole || !profile.currentRole) {
      res.status(400).json({ error: '缺少必填字段：targetRole, currentRole' })
      return
    }

    const { provider, config } = resolveConfig({ providerId, apiKey, baseURL, model })

    if (!config.apiKey) {
      res.status(400).json({ error: '未配置 API Key。请在设置中填写，或在 .env 中配置 LLM_API_KEY。' })
      return
    }

    console.log(`[分析请求] Provider: ${provider.name}, Model: ${config.model}`)
    console.log(`[分析请求] 目标: ${profile.targetRole} (${profile.targetIndustry})`)
    console.log(`[分析请求] 背景: ${profile.currentRole}, ${profile.yearsOfExperience}年`)

    const systemPrompt = buildSystemPrompt()
    const userPrompt = buildUserPrompt(profile)

    const startTime = Date.now()

    const rawResponse = await provider.chat(
      [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      { ...config, temperature: 0.7, maxTokens: 4096 }
    )

    const elapsed = Date.now() - startTime
    console.log(`[分析完成] 耗时 ${(elapsed / 1000).toFixed(1)}s`)

    // 从 LLM 响应中解析 JSON
    const analysisResult = parseAnalysisResponse(rawResponse)

    // 补全 capability 中的 userLevel（LLM 不知道用户的真实水平，需要根据技能匹配来估算）
    if (analysisResult.capability?.requiredSkills && profile.skills) {
      analysisResult.capability.requiredSkills = analysisResult.capability.requiredSkills.map(
        (skill: any) => {
          const hasSkill = profile.skills.some(
            (s) =>
              s.toLowerCase().includes(skill.name.toLowerCase()) ||
              skill.name.toLowerCase().includes(s.toLowerCase())
          )
          return {
            ...skill,
            userLevel: hasSkill
              ? Math.min(skill.importance, Math.floor(Math.random() * 25) + 55)
              : Math.floor(Math.random() * 20) + 10,
          }
        }
      )
    }

    res.json({ success: true, data: analysisResult })
  } catch (err: any) {
    console.error('[分析错误]', err.message)

    // 给用户友好的错误提示
    let userMessage = '分析失败，请稍后重试'
    if (err.message?.includes('401') || err.message?.includes('Unauthorized')) {
      userMessage = 'API Key 无效或已过期，请检查设置'
    } else if (err.message?.includes('429') || err.message?.includes('rate')) {
      userMessage = '请求过于频繁，请稍后再试'
    } else if (err.message?.includes('timeout') || err.message?.includes('ETIMEDOUT')) {
      userMessage = '请求超时，请检查网络连接'
    } else if (err.message?.includes('insufficient_quota')) {
      userMessage = 'API 额度不足，请充值或更换 Key'
    }

    res.status(500).json({ error: userMessage, detail: err.message })
  }
})

/**
 * 从 LLM 的原始文本响应中提取 JSON
 * 处理可能的 markdown 代码块包裹、前后多余文本等情况
 */
function parseAnalysisResponse(raw: string): any {
  let text = raw.trim()

  // 移除 markdown 代码块
  const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (codeBlockMatch) {
    text = codeBlockMatch[1].trim()
  }

  // 尝试找到 JSON 对象的起止位置
  const firstBrace = text.indexOf('{')
  const lastBrace = text.lastIndexOf('}')
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    text = text.slice(firstBrace, lastBrace + 1)
  }

  try {
    return JSON.parse(text)
  } catch {
    console.error('[JSON解析失败] 原始响应:', raw.substring(0, 500))
    throw new Error('AI 返回的格式无法解析，请重试')
  }
}

export default router
