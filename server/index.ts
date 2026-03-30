// ============================================
// Express 服务器入口
// ============================================

import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import analysisRouter from './routes/analysis.js'

// 加载 .env 文件
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// API 路由
app.use('/api', analysisRouter)

// 健康检查
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log('')
  console.log('  ╔══════════════════════════════════════╗')
  console.log('  ║   CareerAI Server 已启动              ║')
  console.log(`  ║   地址: http://localhost:${PORT}          ║`)
  console.log('  ╚══════════════════════════════════════╝')
  console.log('')

  const provider = process.env.LLM_PROVIDER || 'dashscope'
  const hasKey = !!process.env.LLM_API_KEY
  console.log(`  Provider: ${provider}`)
  console.log(`  API Key:  ${hasKey ? '✓ 已配置 (.env)' : '✗ 未配置 (需在前端设置或 .env 中添加)'}`)
  console.log('')
})
