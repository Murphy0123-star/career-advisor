import { Target, TrendingUp, AlertTriangle, CheckCircle2, Zap } from 'lucide-react'
import type { CapabilityAnalysis } from '@/types'

interface CapabilitySectionProps {
  data: CapabilityAnalysis
}

export default function CapabilitySection({ data }: CapabilitySectionProps) {
  return (
    <div className="layer-card layer-capability p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-success/20">
          <Target className="w-5 h-5 text-success" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">能力层 · 差距分析</h3>
          <p className="text-xs text-muted-foreground">精准定位你的能力优势与待提升方向</p>
        </div>
      </div>

      {/* Skill bars */}
      <div className="mb-8">
        <h4 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-success" />
          能力匹配度
        </h4>
        <div className="space-y-4">
          {data.requiredSkills.map((skill) => (
            <div key={skill.name}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-foreground">{skill.name}</span>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-muted-foreground">要求 {skill.importance}%</span>
                  <span className={skill.userLevel >= skill.importance * 0.7 ? 'text-success' : 'text-warm'}>
                    你的水平 {skill.userLevel}%
                  </span>
                </div>
              </div>
              <div className="relative h-2 rounded-full bg-muted overflow-hidden">
                {/* Required level indicator */}
                <div
                  className="absolute top-0 h-full rounded-full bg-foreground/10"
                  style={{ width: `${skill.importance}%` }}
                />
                {/* User level bar */}
                <div
                  className="absolute top-0 h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${skill.userLevel}%`,
                    background: skill.userLevel >= skill.importance * 0.7
                      ? 'hsl(var(--success))'
                      : skill.userLevel >= skill.importance * 0.4
                        ? 'hsl(var(--warm))'
                        : 'hsl(var(--destructive))',
                  }}
                />
                {/* Required level mark */}
                <div
                  className="absolute top-0 w-0.5 h-full bg-foreground/40"
                  style={{ left: `${skill.importance}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gaps */}
      {data.gaps.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warm" />
            能力缺口
          </h4>
          <div className="space-y-2">
            {data.gaps.map((gap) => (
              <div key={gap.skill} className="p-3 rounded-lg bg-background/20 border border-border/20 flex items-start gap-3">
                <span className={`px-2 py-0.5 text-xs rounded-full shrink-0 mt-0.5 ${
                  gap.level === '关键缺口'
                    ? 'bg-destructive/15 text-destructive border border-destructive/20'
                    : 'bg-warm/15 text-warm border border-warm/20'
                }`}>
                  {gap.level}
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">{gap.skill}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{gap.suggestion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strengths */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-success" />
          你的优势
        </h4>
        <div className="space-y-1.5">
          {data.strengths.map((s, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-secondary-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* Transferable skills */}
      <div>
        <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
          <Zap className="w-4 h-4 text-success" />
          可迁移技能
        </h4>
        <div className="flex flex-wrap gap-2">
          {data.transferableSkills.map((skill) => (
            <span key={skill} className="px-3 py-1.5 text-xs rounded-full bg-success/10 text-success border border-success/20">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}