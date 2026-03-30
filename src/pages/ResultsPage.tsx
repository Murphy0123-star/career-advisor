import { ArrowLeft, RefreshCw, Sparkles, Brain, BookOpen, Target, Scale, Rocket, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ThemeToggle from '@/components/ThemeToggle'
import CognitionSection from '@/components/results/CognitionSection'
import InfoSection from '@/components/results/InfoSection'
import CapabilitySection from '@/components/results/CapabilitySection'
import DecisionSection from '@/components/results/DecisionSection'
import ActionSection from '@/components/results/ActionSection'
import type { AnalysisResult, UserProfile } from '@/types'

interface ResultsPageProps {
  result: AnalysisResult
  profile: UserProfile
  onRestart: () => void
  onBack: () => void
}

const navItems = [
  { id: 'cognition', label: '认知层', icon: Brain, color: 'text-primary' },
  { id: 'info', label: '信息层', icon: BookOpen, color: 'text-info' },
  { id: 'capability', label: '能力层', icon: Target, color: 'text-success' },
  { id: 'decision', label: '决策层', icon: Scale, color: 'text-warm' },
  { id: 'action', label: '行动层', icon: Rocket, color: '' },
]

export default function ResultsPage({ result, profile, onRestart, onBack }: ResultsPageProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-border/50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            返回
          </button>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">分析报告</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onRestart}>
              <RefreshCw className="w-4 h-4 mr-1.5" />
              重新分析
            </Button>
          </div>
        </div>
      </header>

      {/* Quick nav */}
      <div className="sticky top-16 z-40 glass-card border-b border-border/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-1 py-2 overflow-x-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all whitespace-nowrap"
              >
                <item.icon className={`w-3.5 h-3.5 ${item.color}`} style={item.id === 'action' ? { color: 'hsl(280, 65%, 55%)' } : undefined} />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Report header */}
      <div className="max-w-4xl mx-auto px-6 pt-8 pb-4">
        <div className="p-6 rounded-2xl border border-border/50" style={{ background: 'var(--gradient-hero)' }}>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 text-xs rounded-full bg-primary/15 text-primary border border-primary/20 font-medium">
                  AI 分析报告
                </span>
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-1">
                {profile.targetRole}
              </h1>
              <p className="text-sm text-muted-foreground">
                {profile.currentRole} · {profile.yearsOfExperience > 0 ? `${profile.yearsOfExperience}年经验` : '应届/实习'} → {profile.targetRole}
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => {
              const el = document.createElement('a')
              const content = document.querySelector('main')?.innerText || ''
              const blob = new Blob([content], { type: 'text/plain' })
              el.href = URL.createObjectURL(blob)
              el.download = `${profile.targetRole}-职业分析报告.txt`
              el.click()
            }}>
              <Download className="w-4 h-4 mr-1.5" />
              导出报告
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-6 pb-16 space-y-6">
        <div id="cognition">
          <CognitionSection data={result.cognition} targetRole={profile.targetRole} />
        </div>
        <div id="info">
          <InfoSection data={result.infoSOP} />
        </div>
        <div id="capability">
          <CapabilitySection data={result.capability} />
        </div>
        <div id="decision">
          <DecisionSection data={result.decision} />
        </div>
        <div id="action">
          <ActionSection data={result.actionPlan} />
        </div>

        {/* Footer CTA */}
        <div className="text-center py-8">
          <div className="divider-gradient mb-8" />
          <p className="text-muted-foreground text-sm mb-4">想探索其他方向？</p>
          <Button variant="warm" size="lg" onClick={onRestart}>
            <Sparkles className="w-4 h-4 mr-2" />
            开始新的分析
          </Button>
        </div>
      </main>
    </div>
  )
}