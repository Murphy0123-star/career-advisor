import { useState } from 'react'
import { CalendarDays, CheckCircle2, Circle, Flag, Rocket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { ActionPlan } from '@/types'

interface ActionSectionProps {
  data: ActionPlan
}

export default function ActionSection({ data }: ActionSectionProps) {
  const [activeTab, setActiveTab] = useState<'7day' | '30day'>('7day')
  const [completedDays, setCompletedDays] = useState<Set<string>>(new Set())

  const toggleDay = (day: string) => {
    setCompletedDays(prev => {
      const next = new Set(prev)
      if (next.has(day)) {
        next.delete(day)
      } else {
        next.add(day)
      }
      return next
    })
  }

  return (
    <div className="layer-card layer-action p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'hsl(280 65% 55% / 0.2)' }}>
          <Rocket className="w-5 h-5" style={{ color: 'hsl(280 65% 55%)' }} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">行动层 · 执行计划</h3>
          <p className="text-xs text-muted-foreground">从今天开始，迈出第一步</p>
        </div>
      </div>

      {/* Tab switch */}
      <div className="flex gap-2 mb-6">
        <Button
          variant={activeTab === '7day' ? 'glow' : 'secondary'}
          size="sm"
          onClick={() => setActiveTab('7day')}
        >
          <CalendarDays className="w-4 h-4 mr-1.5" />
          7 天计划
        </Button>
        <Button
          variant={activeTab === '30day' ? 'glow' : 'secondary'}
          size="sm"
          onClick={() => setActiveTab('30day')}
        >
          <CalendarDays className="w-4 h-4 mr-1.5" />
          30 天计划
        </Button>
      </div>

      {activeTab === '7day' ? (
        <div className="space-y-3">
          {/* Progress */}
          <div className="flex items-center gap-3 mb-4">
            <div className="progress-bar h-1.5 flex-1">
              <div
                className="progress-fill"
                style={{ '--progress-width': `${(completedDays.size / 7) * 100}%` } as React.CSSProperties}
              />
            </div>
            <span className="text-xs text-muted-foreground">{completedDays.size}/7 完成</span>
          </div>

          {data.sevenDayPlan.map((item) => {
            const isCompleted = completedDays.has(item.day)
            return (
              <button
                key={item.day}
                onClick={() => toggleDay(item.day)}
                className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                  isCompleted
                    ? 'bg-success/10 border-success/20'
                    : 'bg-background/20 border-border/20 hover:border-border/40'
                }`}
              >
                <div className="flex items-start gap-3">
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ background: 'hsl(280 65% 55% / 0.15)', color: 'hsl(280 65% 55%)' }}>
                        {item.day}
                      </span>
                      <span className={`text-sm font-medium ${isCompleted ? 'text-success line-through' : 'text-foreground'}`}>
                        {item.task}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="space-y-6">
          {data.thirtyDayPlan.map((week, i) => (
            <div key={week.week} className="relative">
              {i < data.thirtyDayPlan.length - 1 && (
                <div className="absolute left-5 top-12 bottom-0 w-px bg-border/50" />
              )}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: 'var(--gradient-primary)' }}>
                  <span className="text-xs font-bold text-primary-foreground">{i + 1}</span>
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-semibold text-foreground">{week.week}</h4>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-sm text-primary font-medium">{week.goal}</span>
                  </div>
                  <ul className="space-y-1.5 mt-2 mb-3">
                    {week.tasks.map((task, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-secondary-foreground">
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: 'hsl(280 65% 55%)' }} />
                        {task}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/20 border border-border/20">
                    <Flag className="w-3.5 h-3.5 text-warm" />
                    <span className="text-xs text-muted-foreground">里程碑：</span>
                    <span className="text-xs text-foreground font-medium">{week.milestone}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}