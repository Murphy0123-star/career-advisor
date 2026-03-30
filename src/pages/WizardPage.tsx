import { useState } from 'react'
import { ArrowLeft, ArrowRight, Sparkles, Search, Briefcase, GraduationCap, Clock, Wrench, MessageSquare, Settings, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ThemeToggle from '@/components/ThemeToggle'
import type { UserProfile, WizardStep } from '@/types'

interface WizardPageProps {
  onComplete: (profile: UserProfile) => void
  onBack: () => void
  onOpenSettings?: () => void
  error?: string | null
}

const popularRoles = [
  { label: 'AI 产品经理', industry: 'AI / 人工智能' },
  { label: '数据分析师', industry: '互联网 / 数据' },
  { label: 'AI 产品运营', industry: 'AI / 人工智能' },
  { label: 'AIGC 内容创作者', industry: '内容 / 创意' },
  { label: '全栈工程师', industry: '技术 / 开发' },
  { label: '增长产品经理', industry: '互联网 / 增长' },
  { label: 'UX 设计师', industry: '设计 / 体验' },
  { label: '大模型应用开发', industry: 'AI / 开发' },
]

const experienceOptions = [
  { label: '应届 / 实习', value: 0 },
  { label: '1-3 年', value: 2 },
  { label: '3-5 年', value: 4 },
  { label: '5-8 年', value: 6 },
  { label: '8 年以上', value: 9 },
]

const commonSkills = [
  '项目管理', '数据分析', '产品设计', '用户研究',
  'Python', 'SQL', 'Excel', '内容运营',
  '社区运营', '商业分析', 'Figma', '前端开发',
  'AI工具使用', '文案写作', '市场营销', '团队管理',
]

export default function WizardPage({ onComplete, onBack, onOpenSettings, error }: WizardPageProps) {
  const [step, setStep] = useState<WizardStep>(1)
  const [targetRole, setTargetRole] = useState('')
  const [targetIndustry, setTargetIndustry] = useState('')
  const [currentRole, setCurrentRole] = useState('')
  const [yearsOfExperience, setYearsOfExperience] = useState(2)
  const [skills, setSkills] = useState<string[]>([])
  const [education, setEducation] = useState('')
  const [motivation, setMotivation] = useState('')
  const [customSkill, setCustomSkill] = useState('')

  const canProceedStep1 = targetRole.trim().length > 0
  const canProceedStep2 = currentRole.trim().length > 0

  const handleSelectRole = (role: string, industry: string) => {
    setTargetRole(role)
    setTargetIndustry(industry)
  }

  const toggleSkill = (skill: string) => {
    setSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    )
  }

  const addCustomSkill = () => {
    if (customSkill.trim() && !skills.includes(customSkill.trim())) {
      setSkills(prev => [...prev, customSkill.trim()])
      setCustomSkill('')
    }
  }

  const handleSubmit = () => {
    onComplete({
      targetRole,
      targetIndustry: targetIndustry || targetRole,
      currentRole,
      yearsOfExperience,
      skills,
      education,
      motivation,
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-border/50">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </button>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {onOpenSettings && (
              <button onClick={onOpenSettings} className="theme-toggle" title="AI 服务设置">
                <Settings className="w-4 h-4" />
              </button>
            )}
            <Sparkles className="w-4 h-4 text-primary ml-1" />
            <span className="text-sm font-medium text-foreground">职业探索</span>
          </div>
        </div>
      </header>

      {/* Step indicator */}
      <div className="max-w-3xl mx-auto w-full px-6 pt-8">
        <div className="flex items-center gap-3">
          {([1, 2] as const).map((s) => (
            <div key={s} className="flex items-center gap-3 flex-1">
              <div className={`step-indicator w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                step > s ? 'step-completed text-success-foreground' : step === s ? 'step-active text-primary-foreground' : 'step-pending text-muted-foreground'
              }`}>
                {step > s ? '✓' : s}
              </div>
              <span className={`text-sm hidden sm:inline ${step >= s ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                {s === 1 ? '选择方向' : '填写背景'}
              </span>
              {s < 2 && <div className={`flex-1 h-px ${step > s ? 'bg-success' : 'bg-border'}`} />}
            </div>
          ))}
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div className="max-w-3xl mx-auto w-full px-6 pt-4">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/20">
            <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">分析失败</p>
              <p className="text-xs text-muted-foreground mt-0.5">{error}</p>
            </div>
            {onOpenSettings && (
              <Button variant="outline" size="sm" onClick={onOpenSettings}>
                <Settings className="w-3.5 h-3.5 mr-1.5" />
                检查设置
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-8">
        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-foreground mb-2">你想探索哪个方向？</h2>
            <p className="text-muted-foreground mb-8">选择一个热门岗位，或输入你感兴趣的任何方向。</p>

            {/* Search input */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={targetRole}
                onChange={(e) => {
                  setTargetRole(e.target.value)
                  if (!targetIndustry) setTargetIndustry(e.target.value)
                }}
                placeholder="输入目标岗位，如：AI产品经理、数据分析师..."
                className="input-glass w-full h-14 pl-12 pr-4 text-base"
              />
            </div>

            {/* Popular roles */}
            <div>
              <p className="text-xs text-muted-foreground mb-3 uppercase tracking-wider font-medium">热门方向</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {popularRoles.map((role) => (
                  <button
                    key={role.label}
                    onClick={() => handleSelectRole(role.label, role.industry)}
                    className={`tag px-4 py-3 text-sm text-left rounded-xl ${
                      targetRole === role.label ? 'tag-active' : ''
                    }`}
                  >
                    <div className="font-medium">{role.label}</div>
                    <div className="text-xs opacity-60 mt-0.5">{role.industry}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Industry override */}
            {targetRole && (
              <div className="mt-8 animate-fade-in">
                <p className="text-xs text-muted-foreground mb-2">目标行业（可选）</p>
                <input
                  type="text"
                  value={targetIndustry}
                  onChange={(e) => setTargetIndustry(e.target.value)}
                  placeholder="如：人工智能、互联网、金融科技..."
                  className="input-glass w-full h-12 px-4 text-sm"
                />
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-foreground mb-2">简要介绍你的背景</h2>
            <p className="text-muted-foreground mb-8">帮助我们更精准地分析你的能力优势与差距。</p>

            <div className="space-y-6">
              {/* Current role */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <Briefcase className="w-4 h-4 text-primary" />
                  当前岗位
                </label>
                <input
                  type="text"
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  placeholder="如：前端工程师、市场经理、大学生..."
                  className="input-glass w-full h-12 px-4 text-sm"
                />
              </div>

              {/* Years of experience */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <Clock className="w-4 h-4 text-primary" />
                  工作年限
                </label>
                <div className="flex flex-wrap gap-2">
                  {experienceOptions.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => setYearsOfExperience(opt.value)}
                      className={`tag px-4 py-2 text-sm ${
                        yearsOfExperience === opt.value ? 'tag-active' : ''
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <Wrench className="w-4 h-4 text-primary" />
                  已有技能（可多选）
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {commonSkills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`tag px-3 py-1.5 text-xs ${
                        skills.includes(skill) ? 'tag-active' : ''
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addCustomSkill()}
                    placeholder="添加其他技能..."
                    className="input-glass flex-1 h-10 px-3 text-sm"
                  />
                  <Button variant="secondary" size="sm" onClick={addCustomSkill} disabled={!customSkill.trim()}>
                    添加
                  </Button>
                </div>
                {skills.filter(s => !commonSkills.includes(s)).length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {skills.filter(s => !commonSkills.includes(s)).map(s => (
                      <span key={s} className="tag tag-active px-3 py-1.5 text-xs flex items-center gap-1">
                        {s}
                        <button onClick={() => toggleSkill(s)} className="hover:text-destructive">×</button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Education */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  教育背景（可选）
                </label>
                <input
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  placeholder="如：本科 计算机科学、硕士 工商管理..."
                  className="input-glass w-full h-12 px-4 text-sm"
                />
              </div>

              {/* Motivation */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  转型动机（可选）
                </label>
                <textarea
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  placeholder="简要说说你想探索这个方向的原因..."
                  className="input-glass w-full h-24 px-4 py-3 text-sm resize-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom actions */}
      <div className="sticky bottom-0 glass-card border-t border-border/50">
        <div className="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => step === 1 ? onBack() : setStep(1)}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {step === 1 ? '返回' : '上一步'}
          </Button>

          {step === 1 ? (
            <Button
              variant="glow"
              size="lg"
              disabled={!canProceedStep1}
              onClick={() => setStep(2)}
            >
              下一步
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              variant="warm"
              size="lg"
              disabled={!canProceedStep2}
              onClick={handleSubmit}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              开始分析
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}