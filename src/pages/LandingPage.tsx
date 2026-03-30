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
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground text-lg tracking-tight">CareerAI</span>
          </div>
          <div className="flex items-center gap-2">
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
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background image — dimmed in dark, very subtle in light */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-bg.png"
            alt="AI职业探索背景"
            className="w-full h-full object-cover opacity-20 dark:opacity-40"
            loading="eager"
          />
          <div className="absolute inset-0" style={{ background: 'var(--gradient-surface)' }} />
          <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} />
        </div>

        {/* Soft static ambient glow */}
        <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.04] dark:opacity-[0.07] blur-[120px]" style={{ background: 'hsl(var(--primary))' }} />
        <div className="absolute -bottom-40 right-1/3 w-[400px] h-[400px] rounded-full opacity-[0.03] dark:opacity-[0.05] blur-[120px]" style={{ background: 'hsl(var(--warm))' }} />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-8 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">AI 驱动的职业认知顾问</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-in-delay-1" style={{ opacity: 0 }}>
            10 分钟，建立对
            <br />
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'var(--gradient-primary)' }}>
              新行业的完整认知
            </span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-delay-2" style={{ opacity: 0 }}>
            不再碎片化搜索、不再焦虑迷茫。输入你感兴趣的行业或岗位，
            获得结构化的认知框架、能力差距分析和可执行的行动计划。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-delay-3" style={{ opacity: 0 }}>
            <Button variant="warm" size="xl" onClick={onStart} className="min-w-[200px]">
              开始职业探索
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="xl" onClick={() => {
              document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              了解更多
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
          </div>

          {/* Trigger phrases */}
          <div className="animate-fade-in-delay-4" style={{ opacity: 0 }}>
            <p className="text-xs text-muted-foreground mb-3">你是否也有这样的困惑？</p>
            <div className="flex flex-wrap justify-center gap-2">
              {triggers.map((t) => (
                <button key={t} onClick={onStart} className="tag px-3 py-1.5 text-xs">
                  "{t}"
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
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
                className="feature-card p-8 group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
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
              <div key={item.step} className="text-center group">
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
      <footer className="py-12 px-6 border-t border-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
              <Sparkles className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground text-sm">CareerAI</span>
          </div>
          <p className="text-xs text-muted-foreground">AI 职业认知与决策助手 · 让每一次职业选择都有据可依</p>
        </div>
      </footer>
    </div>
  )
}