import { Scale, ThumbsUp, ThumbsDown, AlertTriangle, Lightbulb, MessageCircle } from 'lucide-react'
import type { DecisionAnalysis } from '@/types'

interface DecisionSectionProps {
  data: DecisionAnalysis
}

export default function DecisionSection({ data }: DecisionSectionProps) {
  const scoreColor = data.fitScore >= 70 ? 'text-success' : data.fitScore >= 50 ? 'text-warm' : 'text-destructive'
  const scoreLabel = data.fitScore >= 70 ? '高度匹配' : data.fitScore >= 50 ? '有机会' : '需要努力'
  const scoreRingColor = data.fitScore >= 70 ? 'hsl(var(--success))' : data.fitScore >= 50 ? 'hsl(var(--warm))' : 'hsl(var(--destructive))'

  return (
    <div className="layer-card layer-decision p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-warm/20">
          <Scale className="w-5 h-5 text-warm" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">决策层 · 适合度评估</h3>
          <p className="text-xs text-muted-foreground">帮你理性判断是否值得进入</p>
        </div>
      </div>

      {/* Fit score */}
      <div className="flex items-center gap-6 mb-8 p-5 rounded-xl bg-background/20 border border-border/20">
        <div className="relative w-24 h-24 shrink-0">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50" cy="50" r="42"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="6"
            />
            <circle
              cx="50" cy="50" r="42"
              fill="none"
              stroke={scoreRingColor}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${data.fitScore * 2.64} ${264 - data.fitScore * 2.64}`}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-2xl font-bold ${scoreColor}`}>{data.fitScore}</span>
            <span className="text-xs text-muted-foreground">分</span>
          </div>
        </div>
        <div>
          <p className={`text-lg font-semibold ${scoreColor} mb-1`}>{scoreLabel}</p>
          <p className="text-sm text-muted-foreground">综合你的背景、技能和目标岗位要求，以下是详细分析。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Pros */}
        <div className="p-4 rounded-lg bg-success/5 border border-success/15">
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <ThumbsUp className="w-4 h-4 text-success" />
            有利因素
          </h4>
          <ul className="space-y-2">
            {data.pros.map((pro, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-secondary-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                {pro}
              </li>
            ))}
          </ul>
        </div>

        {/* Cons */}
        <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/15">
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <ThumbsDown className="w-4 h-4 text-destructive" />
            不利因素
          </h4>
          <ul className="space-y-2">
            {data.cons.map((con, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-secondary-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 shrink-0" />
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Risks */}
        <div className="p-4 rounded-lg bg-warm/5 border border-warm/15">
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warm" />
            潜在风险
          </h4>
          <ul className="space-y-2">
            {data.risks.map((risk, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-secondary-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-warm mt-1.5 shrink-0" />
                {risk}
              </li>
            ))}
          </ul>
        </div>

        {/* Opportunities */}
        <div className="p-4 rounded-lg bg-info/5 border border-info/15">
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-info" />
            机会窗口
          </h4>
          <ul className="space-y-2">
            {data.opportunities.map((opp, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-secondary-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-info mt-1.5 shrink-0" />
                {opp}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Verdict */}
      <div className="p-5 rounded-xl border border-warm/20" style={{ background: 'var(--gradient-decision)' }}>
        <div className="flex items-start gap-3">
          <MessageCircle className="w-5 h-5 text-warm shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">顾问建议</p>
            <p className="text-sm text-secondary-foreground leading-relaxed">{data.verdict}</p>
          </div>
        </div>
      </div>
    </div>
  )
}