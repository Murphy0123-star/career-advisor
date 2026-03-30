import { Compass, Brain, Target, Route, Sparkles, ArrowRight, ChevronDown, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ThemeToggle from '@/components/ThemeToggle'

interface LandingPageProps {
  onStart: () => void
  onOpenSettings: () => void
}

const features = [
  {
    icon: Brain,
    title: '行业认知构建',
    description: '快速了解行业全貌、市场规模、核心玩家与发展趋势，建立结构化认知框架。',
    gradient: 'from-primary/20 to-primary/5',
    iconColor: 'text-primary',
  },
  {
    icon: Target,
    title: '能力差距分析',
    description: '精准匹配目标岗位能力模型，识别你的优势与待提升技能，量化差距。',
    gradient: 'from-success/20 to-success/5',
    iconColor: 'text-success',
  },
  {
    icon: Route,
    title: '行动路径规划',
    description: '生成7天/30天可执行学习计划，推荐书籍、课程、社区等学习资源。',
    gradient: 'from-warm/20 to-warm/5',
    iconColor: 'text-warm',
  },
  {
    icon: Compass,
    title: '转型决策辅助',
    description: '综合评估适合度，分析机会与风险，提供理性的决策判断依据。',
    gradient: 'from-info/20 to-info/5',
    iconColor: 'text-info',
  },
]

const triggers = [
  '我想了解 AI 产品经理是做什么的',
  '现在转做 AI 方向还来得及吗',
  '没有 AI 经验怎么进入这个领域',
  '帮我梳理这个岗位需要的能力',
  '给我一个 30 天入门计划',
]

export default function LandingPage({ onStart, onOpenSettings }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[linear-gradient(180deg,hsl(var(--background)/0.94),hsl(var(--background)/0.82))]">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(145deg,hsl(var(--primary)/0.28),hsl(var(--primary)/0.08))] shadow-[0_12px_30px_hsl(var(--primary)/0.12)]">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div>
              <span className="block text-lg font-semibold tracking-tight text-foreground">CareerAI</span>
              <span className="block text-[11px] uppercase tracking-[0.24em] text-muted-foreground">AI Career Workspace</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <button onClick={onOpenSettings} className="theme-toggle" title="AI 服务设置">
              <Settings className="w-4 h-4" />
            </button>
            <Button variant="glow" size="sm" onClick={onStart}>
              开始探索
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 pb-20 pt-32">
        {/* Background image — dimmed in dark, very subtle in light */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-bg.png"
            alt="AI职业探索背景"
            className="w-full h-full object-cover opacity-20 dark:opacity-40"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
          <div className="absolute inset-0" style={{ background: 'var(--gradient-surface)' }} />
          <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} />
        </div>

        {/* Soft static ambient glow */}
        <div className="absolute -top-24 left-1/4 h-[360px] w-[360px] rounded-full opacity-[0.035] dark:opacity-[0.06] blur-[72px]" style={{ background: 'hsl(var(--primary))' }} />
        <div className="absolute -bottom-32 right-1/3 h-[300px] w-[300px] rounded-full opacity-[0.025] dark:opacity-[0.045] blur-[72px]" style={{ background: 'hsl(var(--warm))' }} />

        <div className="absolute left-1/2 top-24 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-primary/8 blur-[72px]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="hero-shell overflow-hidden p-8 md:p-10 lg:p-12">
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="text-left">
                <div className="hero-motion inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 mb-8 animate-fade-in">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-medium tracking-[0.2em] text-primary uppercase">AI 驱动的职业认知顾问</span>
                </div>

                <h1 className="hero-motion text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.05] mb-6 animate-fade-in-delay-1" style={{ opacity: 0 }}>
                  用一场高质量对话
                  <br />
                  <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'var(--gradient-primary)' }}>
                    建立行业判断力
                  </span>
                </h1>

                <p className="hero-motion max-w-2xl text-lg leading-relaxed text-muted-foreground mb-10 animate-fade-in-delay-2" style={{ opacity: 0 }}>
                  不再碎片化搜索，不再靠情绪做职业判断。输入你感兴趣的行业或岗位，
                  获得结构化认知、能力差距分析和真正能执行的下一步行动。
                </p>

                <div className="hero-motion flex flex-col items-start gap-4 sm:flex-row sm:items-center mb-12 animate-fade-in-delay-3" style={{ opacity: 0 }}>
                  <Button variant="warm" size="xl" onClick={onStart} className="min-w-[220px]">
                    开始职业探索
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="xl" onClick={() => {
                    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                  }} className="border-white/10 bg-white/5 hover:bg-white/10">
                    了解更多
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </div>

                <div className="hero-motion animate-fade-in-delay-4" style={{ opacity: 0 }}>
                  <p className="mb-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">常见问题触发词</p>
                  <div className="flex flex-wrap gap-2">
                    {triggers.map((t) => (
                      <button key={t} onClick={onStart} className="tag px-3 py-1.5 text-xs">
                        "{t}"
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="hero-motion feature-card feature-card-hero animate-fade-in-delay-2 p-6" style={{ opacity: 0 }}>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-primary">Workflow</span>
                    <span className="text-sm text-muted-foreground">10 min</span>
                  </div>
                  <div className="space-y-4">
                    {[
                      '建立目标岗位的结构化认知框架',
                      '看清你的能力差距和可迁移优势',
                      '输出 7 天 / 30 天行动路径',
                    ].map((item, index) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                          {index + 1}
                        </div>
                        <p className="text-sm leading-6 text-foreground/90">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="hero-motion feature-card feature-card-hero animate-fade-in-delay-3 p-5" style={{ opacity: 0 }}>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">适合人群</p>
                    <p className="mt-3 text-base font-medium text-foreground">转行者、应届生、想补认知的人</p>
                  </div>
                  <div className="hero-motion feature-card feature-card-hero animate-fade-in-delay-4 p-5" style={{ opacity: 0 }}>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">输出结果</p>
                    <p className="mt-3 text-base font-medium text-foreground">洞察、建议、路径，不只是聊天</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Analysis Layers
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              一次对话，五层深度分析
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              从认知建立到行动落地，我们用结构化的分析框架帮你做出理性的职业判断。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="feature-card feature-card-hero p-8 group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${feature.gradient} transition-transform duration-300 group-hover:scale-110`}>
                  <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6 relative">
        <div className="divider-gradient absolute top-0 left-0 right-0" />
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              简单三步，获取专业分析
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: '选择方向', desc: '输入你想了解的目标行业或岗位' },
              { step: '02', title: '填写背景', desc: '简要描述你的当前角色和技能基础' },
              { step: '03', title: '获取报告', desc: '获得五维度深度分析与行动计划' },
            ].map((item, i) => (
              <div key={item.step} className="feature-card feature-card-hero p-8 text-center group">
                <div className="text-5xl font-bold bg-clip-text text-transparent mb-4 transition-all duration-300 group-hover:scale-110" style={{ backgroundImage: 'var(--gradient-primary)' }}>
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button variant="warm" size="xl" onClick={onStart}>
              立即开始
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[linear-gradient(145deg,hsl(var(--primary)/0.28),hsl(var(--primary)/0.08))]">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
            </div>
            <span className="font-semibold text-foreground text-sm">CareerAI</span>
          </div>
          <p className="text-xs text-muted-foreground">AI 职业认知与决策助手 · 让每一次职业选择都有据可依</p>
        </div>
      </footer>
    </div>
  )
}
