import { useState, useEffect } from 'react'
import { Settings, X, CheckCircle2, AlertCircle, Loader2, Key, Server, Cpu, TestTube } from 'lucide-react'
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

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card shadow-lg animate-scale-in" style={{ opacity: 1 }}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">AI 服务设置</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          {hasEnvKey && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-success/10 border border-success/20">
              <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
              <p className="text-xs text-foreground">
                服务端已配置 API Key（.env），你可以直接使用。下方设置将<strong>覆盖</strong>服务端配置。
              </p>
            </div>
          )}

          {/* Provider 选择 */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
              <Server className="w-4 h-4 text-primary" />
              AI 服务提供商
            </label>
            <select
              value={providerId}
              onChange={(e) => {
                setProviderId(e.target.value)
                setModel('')
                setBaseURL('')
                setTestStatus('idle')
              }}
              className="input-glass w-full h-10 px-3 text-sm"
            >
              {Object.entries(providers).map(([id, info]) => (
                <option key={id} value={id}>{info.name}</option>
              ))}
            </select>
          </div>

          {/* API Key */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
              <Key className="w-4 h-4 text-primary" />
              API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => { setApiKey(e.target.value); setTestStatus('idle') }}
              placeholder={hasEnvKey ? '留空则使用服务端配置' : '输入你的 API Key...'}
              className="input-glass w-full h-10 px-3 text-sm"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {providerId === 'dashscope' && '在阿里云百炼控制台获取 API Key'}
              {providerId === 'openai' && '在 OpenAI Platform 获取 API Key'}
              {providerId === 'deepseek' && '在 DeepSeek 控制台获取 API Key'}
              {providerId === 'moonshot' && '在 Moonshot 控制台获取 API Key'}
            </p>
          </div>

          {/* Model */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
              <Cpu className="w-4 h-4 text-primary" />
              模型
            </label>
            {currentModels.length > 0 ? (
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="input-glass w-full h-10 px-3 text-sm"
              >
                <option value="">使用默认模型</option>
                {currentModels.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="输入模型名称..."
                className="input-glass w-full h-10 px-3 text-sm"
              />
            )}
          </div>

          {/* Base URL (Advanced) */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
              <Server className="w-4 h-4 text-muted-foreground" />
              自定义 Base URL
              <span className="text-xs text-muted-foreground font-normal">（可选）</span>
            </label>
            <input
              type="text"
              value={baseURL}
              onChange={(e) => setBaseURL(e.target.value)}
              placeholder="留空则使用默认地址..."
              className="input-glass w-full h-10 px-3 text-sm"
            />
          </div>

          {/* Test connection */}
          <div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleTest}
              disabled={testStatus === 'testing'}
              className="w-full"
            >
              {testStatus === 'testing' ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <TestTube className="w-4 h-4 mr-2" />
              )}
              测试连接
            </Button>

            {testStatus === 'success' && (
              <div className="flex items-center gap-2 mt-2 p-2 rounded-lg bg-success/10 border border-success/20">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                <span className="text-xs text-foreground">{testMessage}</span>
              </div>
            )}
            {testStatus === 'error' && (
              <div className="flex items-center gap-2 mt-2 p-2 rounded-lg bg-destructive/10 border border-destructive/20">
                <AlertCircle className="w-4 h-4 text-destructive shrink-0" />
                <span className="text-xs text-foreground">{testMessage}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 pt-4 border-t border-border">
          <Button variant="ghost" onClick={onClose}>取消</Button>
          <Button variant="glow" onClick={handleSave}>保存设置</Button>
        </div>
      </div>
    </div>
  )
}