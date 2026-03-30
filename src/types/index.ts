// === Core Types for Career Advisor ===

export interface UserProfile {
  targetRole: string
  targetIndustry: string
  currentRole: string
  yearsOfExperience: number
  skills: string[]
  education: string
  motivation: string
}

export interface IndustryCognition {
  overview: string
  marketSize: string
  growthRate: string
  keyPlayers: string[]
  trends: string[]
  coreRoles: { title: string; description: string }[]
  salaryRange: string
  entryBarrier: string
}

export interface InfoSOP {
  books: { title: string; reason: string }[]
  communities: { name: string; url: string; description: string }[]
  courses: { name: string; platform: string; description: string }[]
  tools: { name: string; description: string }[]
  people: { name: string; role: string; why: string }[]
}

export interface CapabilityAnalysis {
  requiredSkills: { name: string; importance: number; userLevel: number }[]
  gaps: { skill: string; level: string; suggestion: string }[]
  strengths: string[]
  transferableSkills: string[]
}

export interface DecisionAnalysis {
  fitScore: number
  pros: string[]
  cons: string[]
  risks: string[]
  opportunities: string[]
  verdict: string
}

export interface ActionPlan {
  sevenDayPlan: { day: string; task: string; detail: string; completed: boolean }[]
  thirtyDayPlan: { week: string; goal: string; tasks: string[]; milestone: string }[]
}

export interface AnalysisResult {
  cognition: IndustryCognition
  infoSOP: InfoSOP
  capability: CapabilityAnalysis
  decision: DecisionAnalysis
  actionPlan: ActionPlan
}

export type AppView = 'landing' | 'wizard' | 'results'
export type WizardStep = 1 | 2 | 3