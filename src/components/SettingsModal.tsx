import { useState, useEffect } from 'react'
import { Settings, X, CheckCircle2, AlertCircle, Loader2, Key, Server, Cpu, TestTube, ChevronDown, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getLLMSettings, saveLLMSettings, fetchProviders, testConnection } from '@/lib/api-client'

interface SettingsModalProps {
  open: boolean
  onClose: () => void
}

export default function SettingsModal({ open, onClose }: SettingsModalProps) {
  const [providerId, setProviderId] = useState('dashscope')
  const [apiKey, setApiKey] = useState('')
  const [baseURL, setBaseURL] = useState('')
  const [model, setModel] = useState('')
  const [providers, setProviders] = useState<Record<string, { name: string; models: string[] }>>({})
  const [hasEnvKey, setHasEnvKey] = useState(false)
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle')
  const [testMessage, setTestMessage] = useState('')

  // 加载设置
  useEffect(() => {
    if (open) {
      const saved = getLLMSettings()
      setProviderId(saved.providerId)
      setApiKey(saved.apiKey)
      setBaseURL(saved.baseURL)
      setModel(saved.model)
      setTestStatus('idle')
      setTestMessage('')

      fetchProviders()
        .then(data => {
          setProviders(data.providers)
          setHasEnvKey(data.hasEnvKey)
        })
        .catch(() => {
          // 后端可能未启动，使用默认值
          setProviders({
            dashscope: { name: '阿里云百炼 (DashScope)', models: ['qwen-turbo', 'qwen-plus', 'qwen-max'] },
            openai: { name: 'OpenAI', models: ['gpt-4o', 'gpt-4o-mini'] },
            deepseek: { name: 'DeepSeek', models: ['deepseek-chat', 'deepseek-reasoner'] },
            moonshot: { name: '月之暗面 (Moonshot)', models: ['moonshot-v1-8k', 'moonshot-v1-32k'] },
          })
        })
    }
  }, [open])

  const currentModels = providers[providerId]?.models || []

  const handleSave = () => {
    saveLLMSettings({ providerId, apiKey, baseURL, model })
    onClose()
  }

  const handleTest = async () => {
    setTestStatus('testing')
    setTestMessage('')
    try {
      const result = await testConnection({ providerId, apiKey, baseURL, model })
      if (result.success) {
        setTestStatus('success')
        setTestMessage(result.message || '连接成功')
      } else {
        setTestStatus('error')
        setTestMessage(result.error || '连接失败')
      }
    } catch {
      setTestStatus('error')
      setTestMessage('无法连接服务器，请确认后端已启动')
    }
  }

  if (!open) return null

  const providerHint = {
    dashscope: '适合中文场景，默认配置最省心。',
    openai: '通用能力稳定，适合做更均衡的结果分析。',
    deepseek: '推理风格更强，适合需要更详细解释时使用。',
    moonshot: '长文本表现不错，适合更长的背景输入。',
  }[providerId] || '选择一个你已经配置好 Key 的服务商。'

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,hsl(var(--primary)/0.16),transparent_35%),linear-gradient(180deg,hsl(var(--background)/0.78),hsl(var(--background)/0.92))] backdrop-blur-md" onClick={onClose} />

      {/* Modal */}
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(160deg,hsl(var(--card))/0.96,hsla(230,22%,10%,0.92))] shadow-[0_30px_120px_hsl(230_35%_3%/0.55)] animate-scale-in"
        style={{ opacity: 1 }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,hsl(var(--primary)/0.26),transparent_65%)]" />

        {/* Header */}
        <div className="relative flex items-start justify-between border-b border-white/10 px-7 pb-5 pt-7">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-[0.18em] text-primary uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              AI Workspace
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,hsl(var(--secondary)/0.9),hsl(var(--secondary)/0.55))] text-primary shadow-[inset_0_1px_0_hsl(255_255_255/0.05)]">
                <Settings className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">AI 服务设置</h2>
                <p className="mt-1 text-sm text-muted-foreground">调整模型、连接方式和调用来源，让分析结果更稳定。</p>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="rounded-2xl border border-white/10 bg-white/5 p-2 text-muted-foreground transition-all hover:border-white/20 hover:bg-white/10 hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 px-7 py-6 max-h-[68vh] overflow-y-auto">
          {hasEnvKey && (
            <div className="flex items-start gap-3 rounded-2xl border border-success/20 bg-success/10 p-4">
              <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
              <p className="text-sm leading-6 text-foreground/90">
                服务端已配置 API Key（.env），你可以直接使用。下方设置将<strong>覆盖</strong>服务端配置。
              </p>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            <div className="settings-panel md:col-span-2">
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
                <Server className="h-4 w-4 text-primary" />
                AI 服务提供商
              </label>
              <div className="select-shell">
                <select
                  value={providerId}
                  onChange={(e) => {
                    setProviderId(e.target.value)
                    setModel('')
                    setBaseURL('')
                    setTestStatus('idle')
                  }}
                  className="input-glass input-select h-14 w-full pl-4 pr-12 text-sm font-medium"
                >
                  {Object.entries(providers).map(([id, info]) => (
                    <option key={id} value={id}>{info.name}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{providerHint}</p>
            </div>

            <div className="settings-panel md:col-span-2">
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
                <Key className="h-4 w-4 text-primary" />
                API Key
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => { setApiKey(e.target.value); setTestStatus('idle') }}
                placeholder={hasEnvKey ? '留空则使用服务端配置' : '输入你的 API Key...'}
                className="input-glass h-14 w-full px-4 text-sm"
              />
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {providerId === 'dashscope' && '在阿里云百炼控制台获取 API Key'}
                {providerId === 'openai' && '在 OpenAI Platform 获取 API Key'}
                {providerId === 'deepseek' && '在 DeepSeek 控制台获取 API Key'}
                {providerId === 'moonshot' && '在 Moonshot 控制台获取 API Key'}
              </p>
            </div>

            <div className="settings-panel">
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
                <Cpu className="h-4 w-4 text-primary" />
                模型
              </label>
              {currentModels.length > 0 ? (
                <div className="select-shell">
                  <select
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="input-glass input-select h-14 w-full pl-4 pr-12 text-sm"
                  >
                    <option value="">使用默认模型</option>
                    {currentModels.map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              ) : (
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="输入模型名称..."
                  className="input-glass h-14 w-full px-4 text-sm"
                />
              )}
            </div>

            <div className="settings-panel">
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
                <Server className="h-4 w-4 text-muted-foreground" />
                自定义 Base URL
                <span className="text-xs font-normal text-muted-foreground">（可选）</span>
              </label>
              <input
                type="text"
                value={baseURL}
                onChange={(e) => setBaseURL(e.target.value)}
                placeholder="留空则使用默认地址..."
                className="input-glass h-14 w-full px-4 text-sm"
              />
            </div>
          </div>

          {/* Test connection */}
          <div className="settings-panel">
            <Button
              variant="outline"
              onClick={handleTest}
              disabled={testStatus === 'testing'}
              className="h-12 w-full rounded-2xl border-white/10 bg-white/5 text-sm font-medium hover:bg-white/10"
            >
              {testStatus === 'testing' ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <TestTube className="w-4 h-4 mr-2" />
              )}
              测试连接
            </Button>

            {testStatus === 'success' && (
              <div className="mt-3 flex items-center gap-2 rounded-2xl border border-success/20 bg-success/10 p-3">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                <span className="text-sm text-foreground">{testMessage}</span>
              </div>
            )}
            {testStatus === 'error' && (
              <div className="mt-3 flex items-center gap-2 rounded-2xl border border-destructive/20 bg-destructive/10 p-3">
                <AlertCircle className="w-4 h-4 text-destructive shrink-0" />
                <span className="text-sm text-foreground">{testMessage}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-white/10 px-7 py-5">
          <Button variant="ghost" onClick={onClose} className="rounded-2xl px-5">取消</Button>
          <Button variant="glow" onClick={handleSave} className="rounded-2xl px-6">保存设置</Button>
        </div>
      </div>
    </div>
  )
}
