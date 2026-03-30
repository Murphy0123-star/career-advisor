import { useState, useEffect } from 'react'
import { Sparkles, Loader2 } from 'lucide-react'

interface LoadingPageProps {
  stage: string
  percent: number
}

const tips = [
  '正在为你构建行业认知框架...',
  '分析目标岗位的核心能力模型...',
  '匹配你的经验与目标岗位需求...',
  '生成个性化的学习路径...',
  '正在完成最终分析报告...',
]

export default function LoadingPage({ stage, percent }: LoadingPageProps) {
  const [tipIndex, setTipIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTipIndex(prev => (prev + 1) % tips.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        {/* Animated icon */}
        <div className="relative w-20 h-20 mx-auto mb-8">
          <div className="absolute inset-0 rounded-2xl animate-pulse-soft" style={{ background: 'var(--gradient-primary)', opacity: 0.2 }} />
          <div className="absolute inset-2 rounded-xl flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
            <Sparkles className="w-8 h-8 text-primary-foreground animate-pulse-soft" />
          </div>
          <Loader2 className="absolute -top-2 -right-2 w-6 h-6 text-primary animate-spin" />
        </div>

        <h2 className="text-xl font-semibold text-foreground mb-2">AI 正在分析中</h2>
        <p className="text-sm text-muted-foreground mb-8">{stage || tips[tipIndex]}</p>

        {/* Progress bar */}
        <div className="progress-bar h-2 w-full mb-3">
          <div
            className="progress-fill transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground">{percent}%</p>

        {/* Floating tips */}
        <div className="mt-12 p-4 rounded-xl bg-secondary/50 border border-border/50">
          <p className="text-xs text-muted-foreground animate-fade-in" key={tipIndex}>
            💡 {tips[tipIndex]}
          </p>
        </div>
      </div>
    </div>
  )
}