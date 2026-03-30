import { TrendingUp, Users, DollarSign, ShieldCheck, Building2 } from 'lucide-react'
import type { IndustryCognition } from '@/types'

interface CognitionSectionProps {
  data: IndustryCognition
  targetRole: string
}

export default function CognitionSection({ data, targetRole }: CognitionSectionProps) {
  return (
    <div className="layer-card layer-cognition p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-primary/20">
          <Building2 className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">认知层 · 行业全景</h3>
          <p className="text-xs text-muted-foreground">快速了解{targetRole}所在领域的全貌</p>
        </div>
      </div>

      {/* Overview */}
      <p className="text-sm text-secondary-foreground leading-relaxed mb-6">
        {data.overview}
      </p>

      {/* Key metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { icon: TrendingUp, label: '市场规模', value: data.marketSize, color: 'text-primary' },
          { icon: TrendingUp, label: '增长率', value: data.growthRate, color: 'text-success' },
          { icon: DollarSign, label: '薪资范围', value: data.salaryRange, color: 'text-warm' },
          { icon: ShieldCheck, label: '入门门槛', value: data.entryBarrier, color: 'text-info' },
        ].map((metric) => (
          <div key={metric.label} className="p-3 rounded-lg bg-background/30 border border-border/30">
            <metric.icon className={`w-4 h-4 ${metric.color} mb-1.5`} />
            <p className="text-xs text-muted-foreground">{metric.label}</p>
            <p className="text-xs font-medium text-foreground mt-0.5">{metric.value}</p>
          </div>
        ))}
      </div>

      {/* Key players */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          核心玩家
        </h4>
        <div className="flex flex-wrap gap-2">
          {data.keyPlayers.map((player) => (
            <span key={player} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">
              {player}
            </span>
          ))}
        </div>
      </div>

      {/* Trends */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          行业趋势
        </h4>
        <ul className="space-y-2">
          {data.trends.map((trend, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-secondary-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              {trend}
            </li>
          ))}
        </ul>
      </div>

      {/* Core roles */}
      <div>
        <h4 className="text-sm font-medium text-foreground mb-2">核心岗位</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {data.coreRoles.map((role) => (
            <div key={role.title} className="p-3 rounded-lg bg-background/20 border border-border/20">
              <p className="text-sm font-medium text-foreground">{role.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{role.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}