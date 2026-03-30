import { useState, useRef, useEffect, useCallback } from 'react'
import { ArrowLeft, Sparkles, Send, Settings, AlertCircle, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ThemeToggle from '@/components/ThemeToggle'
import type { UserProfile } from '@/types'

// ─── Types ────────────────────────────────────────────────────────

interface ChatWizardPageProps {
  onComplete: (profile: UserProfile) => void
  onBack: () => void
  onOpenSettings?: () => void
  error?: string | null
}

type StepKey = 'targetRole' | 'currentRole' | 'experience' | 'skills' | 'education' | 'motivation' | 'confirm'

interface Message {
  id: string
  role: 'ai' | 'user'
  content: string
  timestamp: number
}

interface ConversationStep {
  key: StepKey
  aiMessage: string | ((ctx: Record<string, string>) => string)
  placeholder: string
  chips?: string[]
  chipLabels?: Record<string, string>
  multiSelect?: boolean
  optional?: boolean
  skipLabel?: string
}

// ─── Conversation Flow ───────────────────────────────────────────

const popularRoles = [
  'AI 产品经理', '数据分析师', 'AI 产品运营', 'AIGC 内容创作者',
  '全栈工程师', '增长产品经理', 'UX 设计师', '大模型应用开发',
]

const experienceOptions = ['应届 / 实习', '1-3 年', '3-5 年', '5-8 年', '8 年以上']

const experienceMap: Record<string, number> = {
  '应届 / 实习': 0,
  '1-3 年': 2,
  '3-5 年': 4,
  '5-8 年': 6,
  '8 年以上': 9,
}

const commonSkills = [
  '项目管理', '数据分析', '产品设计', '用户研究',
  'Python', 'SQL', 'Excel', '内容运营',
  '社区运营', '商业分析', 'Figma', '前端开发',
  'AI工具使用', '文案写作', '市场营销', '团队管理',
]

const STEPS: ConversationStep[] = [
  {
    key: 'targetRole',
    aiMessage: '你好！我是你的 AI 职业顾问。\n\n告诉我，你想探索哪个行业或岗位方向？可以从下面选，也可以直接告诉我。',
    placeholder: '输入你感兴趣的岗位方向...',
    chips: popularRoles,
  },
  {
    key: 'currentRole',
    aiMessage: (ctx) => `「${ctx.targetRole}」—— 很不错的方向！\n\n那你目前从事什么工作呢？`,
    placeholder: '如：前端工程师、市场经理、大学生...',
  },
  {
    key: 'experience',
    aiMessage: (ctx) => `了解，${ctx.currentRole}。你有多少年工作经验了？`,
    placeholder: '选择或输入工作年限...',
    chips: experienceOptions,
  },
  {
    key: 'skills',
    aiMessage: '你目前掌握了哪些技能？可以多选几个，也可以直接输入你的技能。选完后点发送确认。',
    placeholder: '选择技能或输入其他技能...',
    chips: commonSkills,
    multiSelect: true,
  },
  {
    key: 'education',
    aiMessage: '你的教育背景是什么？这是选填项，也可以直接跳过。',
    placeholder: '如：本科 计算机科学、硕士 MBA...',
    optional: true,
    skipLabel: '跳过这个问题',
  },
  {
    key: 'motivation',
    aiMessage: (ctx) => `最后一个问题 —— 是什么让你对「${ctx.targetRole}」产生了兴趣？\n\n了解你的动机能帮我给出更有针对性的建议。`,
    placeholder: '简要说说你的转型动机...',
    optional: true,
    skipLabel: '跳过，直接分析',
  },
]

// ─── Helpers ─────────────────────────────────────────────────────

let msgIdCounter = 0
const createMsg = (role: 'ai' | 'user', content: string): Message => ({
  id: `msg-${++msgIdCounter}`,
  role,
  content,
  timestamp: Date.now(),
})

// ─── Typing Indicator ────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3 animate-fade-in">
      <div className="chat-avatar">
        <Sparkles className="w-3.5 h-3.5 text-primary-foreground" />
      </div>
      <div className="chat-bubble-ai px-5 py-3.5">
        <div className="flex items-center gap-1.5">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
        </div>
      </div>
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────────

export default function ChatWizardPage({ onComplete, onBack, onOpenSettings, error }: ChatWizardPageProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [stepIndex, setStepIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const [inputValue, setInputValue] = useState('')
  const [selectedChips, setSelectedChips] = useState<string[]>([])
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showChips, setShowChips] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const chatEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const currentStep = stepIndex < STEPS.length ? STEPS[stepIndex] : null

  // ─── Auto-scroll ───────────────────────────────────────────
  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping, showChips, showConfirm, scrollToBottom])

  // ─── Show first AI message on mount ────────────────────────
  useEffect(() => {
    const timer = setTimeout(() => {
      const step = STEPS[0]
      const text = typeof step.aiMessage === 'function' ? step.aiMessage({}) : step.aiMessage
      setMessages([createMsg('ai', text)])
      setIsTyping(false)
      // Delay chips appearance for staggered effect
      setTimeout(() => setShowChips(true), 200)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  // ─── Proceed to next step ─────────────────────────────────
  const advanceToStep = useCallback((nextIndex: number, newAnswers: Record<string, string>) => {
    setShowChips(false)
    setSelectedChips([])
    setInputValue('')

    if (nextIndex >= STEPS.length) {
      // All questions answered — show confirm
      setIsTyping(true)
      setTimeout(() => {
        const summary = buildSummaryText(newAnswers)
        setMessages(prev => [...prev, createMsg('ai', summary)])
        setIsTyping(false)
        setTimeout(() => setShowConfirm(true), 300)
      }, 600)
      return
    }

    setStepIndex(nextIndex)
    setIsTyping(true)

    setTimeout(() => {
      const step = STEPS[nextIndex]
      const text = typeof step.aiMessage === 'function' ? step.aiMessage(newAnswers) : step.aiMessage
      setMessages(prev => [...prev, createMsg('ai', text)])
      setIsTyping(false)
      setTimeout(() => setShowChips(true), 200)
    }, 700 + Math.random() * 400) // Slight randomness for natural feel
  }, [])

  // ─── Handle user sends an answer ──────────────────────────
  const handleSend = useCallback(() => {
    if (!currentStep) return

    let userText = ''

    if (currentStep.multiSelect && selectedChips.length > 0) {
      // Merge typed text with selected chips
      const allSkills = [...selectedChips]
      if (inputValue.trim()) {
        inputValue.split(/[,，、]/).forEach(s => {
          const trimmed = s.trim()
          if (trimmed && !allSkills.includes(trimmed)) allSkills.push(trimmed)
        })
      }
      userText = allSkills.join('、')
    } else if (inputValue.trim()) {
      userText = inputValue.trim()
    } else if (selectedChips.length === 1) {
      userText = selectedChips[0]
    }

    if (!userText) return

    // Add user message
    setMessages(prev => [...prev, createMsg('user', userText)])

    // Store answer
    const newAnswers = { ...answers, [currentStep.key]: userText }
    setAnswers(newAnswers)

    // Go next
    advanceToStep(stepIndex + 1, newAnswers)
  }, [currentStep, inputValue, selectedChips, answers, stepIndex, advanceToStep])

  // ─── Handle skip optional question ────────────────────────
  const handleSkip = useCallback(() => {
    if (!currentStep) return

    setMessages(prev => [...prev, createMsg('user', '跳过')])
    const newAnswers = { ...answers, [currentStep.key]: '' }
    setAnswers(newAnswers)
    advanceToStep(stepIndex + 1, newAnswers)
  }, [currentStep, answers, stepIndex, advanceToStep])

  // ─── Handle chip click ────────────────────────────────────
  const handleChipClick = (chip: string) => {
    if (currentStep?.multiSelect) {
      setSelectedChips(prev =>
        prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip]
      )
    } else {
      // Single-select: immediately send
      setMessages(prev => [...prev, createMsg('user', chip)])
      const newAnswers = { ...answers, [currentStep!.key]: chip }
      setAnswers(newAnswers)
      setShowChips(false)
      advanceToStep(stepIndex + 1, newAnswers)
    }
  }

  // ─── Handle confirm & submit ──────────────────────────────
  const handleConfirm = () => {
    const skillsList = (answers.skills || '').split('、').filter(Boolean)
    const profile: UserProfile = {
      targetRole: answers.targetRole || '',
      targetIndustry: answers.targetRole || '',
      currentRole: answers.currentRole || '',
      yearsOfExperience: experienceMap[answers.experience] ?? 2,
      skills: skillsList,
      education: answers.education || '',
      motivation: answers.motivation || '',
    }
    onComplete(profile)
  }

  // ─── Handle enter key ─────────────────────────────────────
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  // ─── Build summary text ───────────────────────────────────
  function buildSummaryText(ctx: Record<string, string>) {
    let text = '太好了，信息收集完成！我来确认一下：\n\n'
    text += `  目标方向：${ctx.targetRole}\n`
    text += `  当前岗位：${ctx.currentRole}\n`
    text += `  工作年限：${ctx.experience}\n`
    text += `  已有技能：${ctx.skills}\n`
    if (ctx.education) text += `  教育背景：${ctx.education}\n`
    if (ctx.motivation) text += `  转型动机：${ctx.motivation}\n`
    text += '\n准备好了吗？点击下方按钮开始深度分析。'
    return text
  }

  // ─── Can send? ─────────────────────────────────────────────
  const canSend = currentStep?.multiSelect
    ? (selectedChips.length > 0 || inputValue.trim().length > 0)
    : inputValue.trim().length > 0

  // ─── Render ────────────────────────────────────────────────
  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-border/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">返回</span>
          </button>
          <div className="flex items-center gap-1.5">
            <div className="chat-avatar !w-6 !h-6 !rounded-md">
              <Sparkles className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-foreground">CareerAI</span>
            <span className="text-xs text-muted-foreground ml-1 hidden sm:inline">职业顾问</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            {onOpenSettings && (
              <button onClick={onOpenSettings} className="theme-toggle" title="AI 服务设置">
                <Settings className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Error banner */}
      {error && (
        <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 pt-3">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-destructive/10 border border-destructive/20">
            <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">分析失败</p>
              <p className="text-xs text-muted-foreground mt-0.5 break-words">{error}</p>
            </div>
            {onOpenSettings && (
              <Button variant="outline" size="sm" onClick={onOpenSettings} className="shrink-0">
                <Settings className="w-3 h-3 mr-1" />
                设置
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Chat messages area */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {messages.map((msg) => (
            <div key={msg.id}>
              {msg.role === 'ai' ? (
                <div className="flex items-end gap-3">
                  <div className="chat-avatar">
                    <Sparkles className="w-3.5 h-3.5 text-primary-foreground" />
                  </div>
                  <div className="chat-bubble-ai px-5 py-3.5 max-w-[85%] sm:max-w-[75%]">
                    <p className="text-sm leading-relaxed whitespace-pre-line">{msg.content}</p>
                  </div>
                </div>
              ) : (
                <div className="flex justify-end">
                  <div className="chat-bubble-user px-5 py-3 max-w-[85%] sm:max-w-[70%]">
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && <TypingIndicator />}

          {/* Quick reply chips (shown after AI message, before user responds) */}
          {!isTyping && showChips && currentStep?.chips && !showConfirm && (
            <div className="pl-11 pt-1">
              <div className="flex flex-wrap gap-2">
                {currentStep.chips.map((chip, i) => (
                  <button
                    key={chip}
                    onClick={() => handleChipClick(chip)}
                    className={`chat-chip ${
                      selectedChips.includes(chip) ? 'chat-chip-active' : ''
                    }`}
                    style={{ animationDelay: `${i * 0.04}s` }}
                  >
                    {selectedChips.includes(chip) && (
                      <Check className="w-3 h-3 inline mr-1 -ml-0.5" />
                    )}
                    {chip}
                  </button>
                ))}
              </div>
              {currentStep.multiSelect && selectedChips.length > 0 && (
                <div className="mt-3 animate-fade-in">
                  <p className="text-xs text-muted-foreground">
                    已选 {selectedChips.length} 项 · 可继续选择或直接发送
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Skip button for optional questions */}
          {!isTyping && showChips && currentStep?.optional && !showConfirm && (
            <div className="pl-11 pt-2">
              <button
                onClick={handleSkip}
                className="text-xs text-muted-foreground hover:text-primary transition-colors underline underline-offset-4 decoration-dashed"
              >
                {currentStep.skipLabel || '跳过'}
              </button>
            </div>
          )}

          {/* Confirm card */}
          {showConfirm && (
            <div className="pl-11 pt-2">
              <div className="flex flex-col sm:flex-row gap-3 animate-fade-in">
                <Button variant="warm" size="lg" onClick={handleConfirm} className="gap-2">
                  <Sparkles className="w-4 h-4" />
                  开始深度分析
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => {
                    // Reset everything
                    setMessages([])
                    setStepIndex(0)
                    setAnswers({})
                    setSelectedChips([])
                    setShowConfirm(false)
                    setShowChips(false)
                    setIsTyping(true)
                    msgIdCounter = 0
                    setTimeout(() => {
                      const step = STEPS[0]
                      const text = typeof step.aiMessage === 'function' ? step.aiMessage({}) : step.aiMessage
                      setMessages([createMsg('ai', text)])
                      setIsTyping(false)
                      setTimeout(() => setShowChips(true), 200)
                    }, 600)
                  }}
                >
                  重新填写
                </Button>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Input bar — hidden when confirming */}
      {!showConfirm && !isTyping && currentStep && (
        <div className="chat-input-bar">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3">
            <div className="flex items-end gap-3">
              <textarea
                ref={inputRef}
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value)
                  // Auto-resize
                  e.target.style.height = 'auto'
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
                }}
                onKeyDown={handleKeyDown}
                placeholder={currentStep.placeholder}
                rows={1}
                className="chat-input flex-1 px-5 py-3 text-sm min-h-[44px] max-h-[120px]"
              />
              <button
                onClick={handleSend}
                disabled={!canSend}
                className="chat-send-btn mb-0.5"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            {currentStep.optional && (
              <p className="text-[11px] text-muted-foreground mt-1.5 ml-1">
                选填问题，按 Enter 发送 或 <button onClick={handleSkip} className="text-primary hover:underline">{currentStep.skipLabel || '跳过'}</button>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
