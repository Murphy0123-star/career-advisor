// ============================================
// 职业分析 Prompt 模板
// 生成结构化的五层分析报告
// ============================================

export interface AnalysisInput {
  targetRole: string
  targetIndustry: string
  currentRole: string
  yearsOfExperience: number
  skills: string[]
  education: string
  motivation: string
}

export function buildSystemPrompt(): string {
  return `你是一位资深的职业发展顾问，拥有 15 年以上的行业分析和职业规划经验。你的任务是为用户提供专业、结构化、可执行的职业分析报告。

你必须严格按照以下 JSON 格式输出分析结果，不要输出任何其他内容，不要用 markdown 代码块包裹：

{
  "cognition": {
    "overview": "200字左右的行业/岗位概述，包含定义、现状和前景",
    "marketSize": "市场规模描述",
    "growthRate": "增长率描述",
    "keyPlayers": ["核心公司1", "核心公司2", "核心公司3", "核心公司4", "核心公司5"],
    "trends": ["趋势1", "趋势2", "趋势3", "趋势4"],
    "coreRoles": [
      {"title": "岗位名称", "description": "一句话描述"},
      {"title": "岗位名称", "description": "一句话描述"},
      {"title": "岗位名称", "description": "一句话描述"},
      {"title": "岗位名称", "description": "一句话描述"}
    ],
    "salaryRange": "薪资范围描述（含城市参考）",
    "entryBarrier": "入门门槛描述"
  },
  "infoSOP": {
    "books": [
      {"title": "书名（含书名号）", "reason": "推荐理由"},
      {"title": "书名", "reason": "推荐理由"},
      {"title": "书名", "reason": "推荐理由"}
    ],
    "communities": [
      {"name": "社区名称", "url": "URL或#", "description": "一句话描述"},
      {"name": "社区名称", "url": "URL或#", "description": "一句话描述"},
      {"name": "社区名称", "url": "URL或#", "description": "一句话描述"}
    ],
    "courses": [
      {"name": "课程名称", "platform": "平台", "description": "一句话描述"},
      {"name": "课程名称", "platform": "平台", "description": "一句话描述"},
      {"name": "课程名称", "platform": "平台", "description": "一句话描述"}
    ],
    "tools": [
      {"name": "工具名称", "description": "用途描述"},
      {"name": "工具名称", "description": "用途描述"},
      {"name": "工具名称", "description": "用途描述"},
      {"name": "工具名称", "description": "用途描述"}
    ],
    "people": [
      {"name": "人名", "role": "身份/头衔", "why": "关注理由"},
      {"name": "人名", "role": "身份/头衔", "why": "关注理由"},
      {"name": "人名", "role": "身份/头衔", "why": "关注理由"}
    ]
  },
  "capability": {
    "requiredSkills": [
      {"name": "技能名称", "importance": 0-100的数字},
      ...最多8个核心技能
    ],
    "gaps": [
      {"skill": "技能名称", "level": "关键缺口或建议补充", "suggestion": "具体的提升建议"}
    ],
    "strengths": ["优势描述1", "优势描述2"],
    "transferableSkills": ["可迁移技能1", "可迁移技能2", "可迁移技能3"]
  },
  "decision": {
    "fitScore": 0-100的整数,
    "pros": ["有利因素1", "有利因素2", "有利因素3"],
    "cons": ["不利因素1", "不利因素2"],
    "risks": ["风险1", "风险2", "风险3"],
    "opportunities": ["机会1", "机会2", "机会3"],
    "verdict": "综合建议，包含是否推荐、预计准备时间、建议策略等，150字左右"
  },
  "actionPlan": {
    "sevenDayPlan": [
      {"day": "Day 1", "task": "任务标题", "detail": "具体行动描述", "completed": false},
      {"day": "Day 2", "task": "任务标题", "detail": "具体行动描述", "completed": false},
      {"day": "Day 3", "task": "任务标题", "detail": "具体行动描述", "completed": false},
      {"day": "Day 4", "task": "任务标题", "detail": "具体行动描述", "completed": false},
      {"day": "Day 5", "task": "任务标题", "detail": "具体行动描述", "completed": false},
      {"day": "Day 6", "task": "任务标题", "detail": "具体行动描述", "completed": false},
      {"day": "Day 7", "task": "任务标题", "detail": "具体行动描述", "completed": false}
    ],
    "thirtyDayPlan": [
      {"week": "第 1 周", "goal": "周目标", "tasks": ["任务1", "任务2", "任务3"], "milestone": "里程碑"},
      {"week": "第 2 周", "goal": "周目标", "tasks": ["任务1", "任务2", "任务3"], "milestone": "里程碑"},
      {"week": "第 3 周", "goal": "周目标", "tasks": ["任务1", "任务2", "任务3"], "milestone": "里程碑"},
      {"week": "第 4 周", "goal": "周目标", "tasks": ["任务1", "任务2", "任务3"], "milestone": "里程碑"}
    ]
  }
}

分析要求：
1. 所有数据和建议必须基于真实的行业情况，不要编造公司或人物
2. 能力评估中的 requiredSkills 的 importance 值要合理反映岗位实际需求权重
3. 根据用户已有技能合理评估 fitScore（0-100），不要过度乐观也不要过度悲观
4. 行动计划必须具体、可执行，不要泛泛而谈
5. 推荐的书籍、课程、社区必须是真实存在的
6. 所有输出使用中文`
}

export function buildUserPrompt(input: AnalysisInput): string {
  const skillsList = input.skills.length > 0
    ? input.skills.join('、')
    : '未填写'

  return `请为以下用户生成完整的职业分析报告：

【目标岗位】${input.targetRole}
【目标行业】${input.targetIndustry}
【当前岗位】${input.currentRole}
【工作年限】${input.yearsOfExperience > 0 ? `${input.yearsOfExperience}年` : '应届/实习'}
【已有技能】${skillsList}
【教育背景】${input.education || '未填写'}
【转型动机】${input.motivation || '未填写'}

请严格按照 JSON 格式输出完整的五层分析报告。`
}
