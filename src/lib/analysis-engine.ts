import type { UserProfile, AnalysisResult } from '@/types'

// Simulated AI analysis engine that generates structured career analysis
// In production, this would call an actual LLM API

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function generateAnalysis(
  profile: UserProfile,
  onProgress: (stage: string, percent: number) => void
): Promise<AnalysisResult> {
  const { targetRole, targetIndustry, currentRole, yearsOfExperience, skills } = profile

  onProgress('正在分析行业数据...', 10)
  await delay(800)

  onProgress('正在构建认知框架...', 25)
  await delay(600)

  onProgress('正在匹配能力模型...', 45)
  await delay(700)

  onProgress('正在评估适合度...', 65)
  await delay(500)

  onProgress('正在生成行动计划...', 80)
  await delay(600)

  onProgress('分析完成', 100)
  await delay(300)

  return buildAnalysis(profile)
}

function buildAnalysis(profile: UserProfile): AnalysisResult {
  const { targetRole, targetIndustry, currentRole, yearsOfExperience, skills } = profile

  const roleData = getRoleSpecificData(targetRole, targetIndustry)

  // Calculate skill match
  const commonSkills = skills.filter(s =>
    roleData.requiredSkills.some(rs => rs.name.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(rs.name.toLowerCase()))
  )
  const fitScore = Math.min(95, Math.max(35, 
    40 + commonSkills.length * 8 + Math.min(yearsOfExperience, 8) * 3 + (currentRole ? 5 : 0)
  ))

  return {
    cognition: {
      overview: roleData.overview,
      marketSize: roleData.marketSize,
      growthRate: roleData.growthRate,
      keyPlayers: roleData.keyPlayers,
      trends: roleData.trends,
      coreRoles: roleData.coreRoles,
      salaryRange: roleData.salaryRange,
      entryBarrier: roleData.entryBarrier,
    },
    infoSOP: roleData.infoSOP,
    capability: {
      requiredSkills: roleData.requiredSkills.map(rs => ({
        ...rs,
        userLevel: commonSkills.some(cs => 
          cs.toLowerCase().includes(rs.name.toLowerCase()) || rs.name.toLowerCase().includes(cs.toLowerCase())
        ) ? Math.min(rs.importance, Math.floor(Math.random() * 30) + 50) : Math.floor(Math.random() * 25) + 10
      })),
      gaps: roleData.requiredSkills
        .filter(rs => !commonSkills.some(cs => cs.toLowerCase().includes(rs.name.toLowerCase())))
        .slice(0, 4)
        .map(rs => ({
          skill: rs.name,
          level: rs.importance > 70 ? '关键缺口' : '建议补充',
          suggestion: `建议通过${rs.importance > 70 ? '系统课程' : '项目实践'}提升${rs.name}能力`,
        })),
      strengths: commonSkills.length > 0
        ? commonSkills.map(s => `已具备${s}基础，可快速迁移`)
        : [`${yearsOfExperience}年职场经验带来的通用能力`, '结构化思维与问题解决能力'],
      transferableSkills: [
        `${currentRole}岗位中的项目管理经验`,
        '跨部门沟通与协调能力',
        '数据驱动的决策思维',
        ...(yearsOfExperience > 3 ? ['团队管理与领导力'] : []),
      ],
    },
    decision: {
      fitScore,
      pros: [
        `${targetIndustry}行业正处于快速增长期，市场机会大`,
        `你的${currentRole}经验可以为${targetRole}提供独特视角`,
        ...(commonSkills.length > 0 ? [`已具备${commonSkills.slice(0, 2).join('、')}等相关技能`] : []),
        `${yearsOfExperience}年工作经验提供了扎实的职业基础`,
      ],
      cons: [
        ...(commonSkills.length < 3 ? ['技能匹配度有提升空间，需要针对性学习'] : []),
        '行业竞争激烈，需要差异化定位',
        '转型初期可能面临薪资调整',
      ],
      risks: [
        '行业发展速度快，技术栈更新频繁',
        '初期可能缺少行业人脉网络',
        '学习曲线较陡，需要持续投入时间',
      ],
      opportunities: [
        `${targetIndustry}领域人才缺口大，入场时机好`,
        '跨行业背景反而可能成为竞争优势',
        'AI工具降低了很多技术门槛',
        '远程办公趋势扩大了岗位选择范围',
      ],
      verdict: fitScore > 70
        ? `综合评估，你转向${targetRole}的可行性较高。建议在保持现有工作的同时，利用业余时间系统学习，3-6个月后可以开始尝试相关岗位。`
        : fitScore > 50
          ? `转向${targetRole}有一定挑战但完全可行。建议先集中补齐核心技能差距，同时通过项目实践积累经验，预计需要6-12个月的准备期。`
          : `转向${targetRole}需要较大的能力跨越。建议先从相关的过渡岗位入手，逐步积累行业经验和技能，制定12个月以上的转型计划。`,
    },
    actionPlan: {
      sevenDayPlan: [
        { day: 'Day 1', task: '行业认知建立', detail: `阅读${targetIndustry}行业报告，建立基础认知框架`, completed: false },
        { day: 'Day 2', task: '岗位要求调研', detail: `在招聘平台搜集20个${targetRole}的JD，提取共性要求`, completed: false },
        { day: 'Day 3', task: '技能差距分析', detail: '对照JD要求，列出自己已有和欠缺的技能清单', completed: false },
        { day: 'Day 4', task: '学习资源收集', detail: '收集推荐的书籍、课程、社区资源，制定学习优先级', completed: false },
        { day: 'Day 5', task: '社区探索', detail: '加入2-3个行业社区，开始关注行业动态和讨论', completed: false },
        { day: 'Day 6', task: '工具体验', detail: `安装和体验${targetRole}常用的核心工具`, completed: false },
        { day: 'Day 7', task: '计划复盘', detail: '总结一周收获，调整后续30天学习计划', completed: false },
      ],
      thirtyDayPlan: [
        {
          week: '第 1 周',
          goal: '建立行业认知基础',
          tasks: ['完成行业入门书籍/课程学习', '整理行业知识图谱', '建立学习笔记体系'],
          milestone: '能够用自己的话向他人介绍这个行业',
        },
        {
          week: '第 2 周',
          goal: '核心技能入门',
          tasks: [`开始${targetRole}核心技能学习`, '完成基础教程和练习', '尝试第一个小型实践项目'],
          milestone: '完成第一个入门级项目作品',
        },
        {
          week: '第 3 周',
          goal: '实践与人脉建设',
          tasks: ['深入实践项目，积累作品', '主动在社区分享学习心得', '联系2-3位行业从业者进行信息面谈'],
          milestone: '获得至少一次行业内人士的交流反馈',
        },
        {
          week: '第 4 周',
          goal: '总结与下一步规划',
          tasks: ['整理作品集和学习成果', '更新简历，突出可迁移经验', '制定下一阶段3个月详细计划'],
          milestone: '拥有可展示的作品集和清晰的下阶段计划',
        },
      ],
    },
  }
}

interface RoleData {
  overview: string
  marketSize: string
  growthRate: string
  keyPlayers: string[]
  trends: string[]
  coreRoles: { title: string; description: string }[]
  salaryRange: string
  entryBarrier: string
  requiredSkills: { name: string; importance: number }[]
  infoSOP: {
    books: { title: string; reason: string }[]
    communities: { name: string; url: string; description: string }[]
    courses: { name: string; platform: string; description: string }[]
    tools: { name: string; description: string }[]
    people: { name: string; role: string; why: string }[]
  }
}

function getRoleSpecificData(targetRole: string, targetIndustry: string): RoleData {
  const roleKey = targetRole.toLowerCase()

  if (roleKey.includes('产品') && (roleKey.includes('ai') || roleKey.includes('人工智能'))) {
    return getAIProductData()
  }
  if (roleKey.includes('数据') && roleKey.includes('分析')) {
    return getDataAnalystData()
  }
  if (roleKey.includes('运营') && (roleKey.includes('ai') || roleKey.includes('人工智能'))) {
    return getAIOperationsData()
  }

  return getGenericRoleData(targetRole, targetIndustry)
}

function getAIProductData(): RoleData {
  return {
    overview: 'AI产品经理是连接技术与商业的关键角色，负责将AI技术能力转化为满足用户需求的产品方案。与传统产品经理不同，AI PM需要理解模型能力边界、数据需求和AI特有的产品设计范式（如prompt工程、RAG架构、多模态交互等）。当前正处于行业爆发期，大量企业在寻找既懂AI又懂产品的复合型人才。',
    marketSize: '全球AI市场规模预计2026年达5000亿美元',
    growthRate: '年增长率38%+',
    keyPlayers: ['OpenAI', '百度文心', '阿里通义', '字节豆包', '腾讯混元', 'Anthropic', 'Google DeepMind'],
    trends: [
      '大模型应用层产品爆发，Copilot模式成为主流',
      'AI Agent和工作流自动化成为新热点',
      '多模态交互（文本+图像+语音）产品涌现',
      '垂直行业AI解决方案需求旺盛',
      'AI产品安全性与合规性要求提升',
    ],
    coreRoles: [
      { title: 'AI产品经理', description: '负责AI产品规划、需求定义和上市策略' },
      { title: 'AI应用架构师', description: '设计AI产品的技术架构和数据流' },
      { title: 'Prompt工程师', description: '优化AI模型输入输出，提升产品体验' },
      { title: 'AI产品运营', description: '负责AI产品的用户增长和数据运营' },
    ],
    salaryRange: '25K-60K/月（一线城市）',
    entryBarrier: '中等 - 需要产品基础 + AI认知，不要求编程',
    requiredSkills: [
      { name: '产品设计', importance: 90 },
      { name: 'AI技术理解', importance: 85 },
      { name: '数据分析', importance: 75 },
      { name: '用户研究', importance: 80 },
      { name: 'Prompt工程', importance: 70 },
      { name: '项目管理', importance: 72 },
      { name: '商业分析', importance: 68 },
      { name: '技术沟通', importance: 78 },
    ],
    infoSOP: {
      books: [
        { title: '《AI产品经理：从入门到精通》', reason: '系统了解AI PM的核心能力模型和工作方法' },
        { title: '《深度学习入门：基于Python的理论与实现》', reason: '建立对AI技术的基础理解' },
        { title: '《启示录：打造用户喜爱的产品》', reason: '产品思维和方法论的经典之作' },
      ],
      communities: [
        { name: '即刻 - AI产品圈', url: 'https://okjk.co', description: 'AI产品从业者的活跃交流社区' },
        { name: '人人都是产品经理', url: 'https://woshipm.com', description: '产品经理综合学习平台，AI板块活跃' },
        { name: 'AI产品星球', url: '#', description: '知识星球上的AI产品垂直社区' },
      ],
      courses: [
        { name: 'AI产品经理实战课', platform: '极客时间', description: '从0到1构建AI产品的系统课程' },
        { name: 'ChatGPT Prompt Engineering', platform: 'DeepLearning.AI', description: 'Prompt工程基础' },
        { name: '产品经理能力进阶', platform: '三节课', description: '产品基础能力系统提升' },
      ],
      tools: [
        { name: 'ChatGPT / Claude', description: '日常使用大模型产品，积累体感' },
        { name: 'Figma', description: '产品原型设计和协作工具' },
        { name: 'Dify / Coze', description: 'AI应用搭建平台，快速验证想法' },
        { name: 'Notion AI', description: '文档写作与知识管理' },
      ],
      people: [
        { name: '李志飞', role: '出门问问CEO', why: '深入理解AI产品商业化' },
        { name: '张鹏', role: 'AI产品专家', why: '产品视角理解AI落地' },
        { name: '吴恩达', role: 'DeepLearning.AI创始人', why: 'AI教育领域权威' },
      ],
    },
  }
}

function getDataAnalystData(): RoleData {
  return {
    overview: '数据分析师通过收集、处理和分析数据，为企业决策提供数据支持。随着AI时代的到来，数据分析正在从传统的报表分析向智能分析演进，掌握AI工具的数据分析师将具备更强的竞争力。这个岗位既是技术岗也是业务岗，需要用数据思维解决实际业务问题。',
    marketSize: '中国数据分析市场规模超3000亿元',
    growthRate: '年增长率25%+',
    keyPlayers: ['阿里巴巴', '字节跳动', '腾讯', '美团', '京东', '快手', 'PDD'],
    trends: [
      'AI辅助分析工具（如ChatGPT数据分析）降低门槛',
      '实时数据分析需求增长',
      '数据隐私合规要求提升',
      '业务导向的全链路分析成为标配',
    ],
    coreRoles: [
      { title: '数据分析师', description: '业务数据分析、报表制作与洞察挖掘' },
      { title: '商业分析师', description: '面向战略的深度业务分析' },
      { title: '数据产品经理', description: '数据平台和BI产品规划' },
      { title: '增长分析师', description: '用户增长策略的数据支持' },
    ],
    salaryRange: '15K-40K/月（一线城市）',
    entryBarrier: '中低 - SQL+Excel必备，Python加分',
    requiredSkills: [
      { name: 'SQL', importance: 95 },
      { name: 'Excel/表格', importance: 85 },
      { name: 'Python', importance: 70 },
      { name: '数据可视化', importance: 80 },
      { name: '统计学基础', importance: 75 },
      { name: '业务理解力', importance: 85 },
      { name: 'BI工具', importance: 65 },
      { name: '沟通表达', importance: 72 },
    ],
    infoSOP: {
      books: [
        { title: '《精益数据分析》', reason: '理解如何用数据驱动业务决策' },
        { title: '《SQL必知必会》', reason: 'SQL是数据分析师的看家本领' },
        { title: '《利用Python进行数据分析》', reason: 'Python数据分析实战经典' },
      ],
      communities: [
        { name: '数据分析星球', url: '#', description: '数据从业者交流平台' },
        { name: 'Kaggle', url: 'https://kaggle.com', description: '全球数据科学竞赛与学习社区' },
        { name: '数据人创作者联盟', url: '#', description: '国内数据分析从业者社区' },
      ],
      courses: [
        { name: 'SQL从入门到精通', platform: 'LeetCode', description: '在线SQL练习，边做边学' },
        { name: '数据分析实战', platform: '极客时间', description: '业务导向的数据分析课程' },
        { name: 'Google Data Analytics', platform: 'Coursera', description: 'Google官方数据分析证书课程' },
      ],
      tools: [
        { name: 'SQL + 数据库', description: 'MySQL/PostgreSQL，数据查询基础' },
        { name: 'Tableau / PowerBI', description: '数据可视化工具' },
        { name: 'Python + Pandas', description: '数据处理和分析利器' },
        { name: 'Jupyter Notebook', description: '交互式数据分析环境' },
      ],
      people: [
        { name: '陈为', role: '浙大可视化教授', why: '数据可视化权威' },
        { name: '秦路', role: '数据分析教育者', why: '系统的数据分析学习路径' },
        { name: '廖雪峰', role: '技术教育者', why: 'Python入门学习推荐' },
      ],
    },
  }
}

function getAIOperationsData(): RoleData {
  return {
    overview: 'AI产品运营是一个新兴岗位，负责AI产品的用户增长、内容运营、社区建设和数据驱动的运营策略。与传统运营不同，AI运营需要理解模型能力、prompt优化和AI产品特有的用户行为模式。这个方向非常适合有运营基础想进入AI领域的从业者。',
    marketSize: 'AI应用市场规模持续扩大，运营岗位需求旺盛',
    growthRate: '岗位数量年增长50%+',
    keyPlayers: ['字节跳动', '百度', '阿里', '腾讯', 'OPPO/vivo', '众多AI创业公司'],
    trends: [
      'AI原生产品的运营方法论正在形成',
      'Prompt运营成为新的专业方向',
      'AI社区运营和生态建设需求增长',
      'AI内容创作和分发策略演进',
    ],
    coreRoles: [
      { title: 'AI产品运营', description: '负责AI产品的用户增长和留存策略' },
      { title: 'AI内容运营', description: 'AI生成内容的策划和质量管理' },
      { title: 'AI社区运营', description: 'AI产品用户社区的建设和活跃度提升' },
      { title: 'Prompt运营', description: '提示词库建设和优化运营' },
    ],
    salaryRange: '18K-45K/月（一线城市）',
    entryBarrier: '中低 - 运营基础 + AI使用经验即可入门',
    requiredSkills: [
      { name: '用户增长', importance: 85 },
      { name: '内容运营', importance: 80 },
      { name: '数据分析', importance: 78 },
      { name: 'AI产品理解', importance: 82 },
      { name: '社区运营', importance: 70 },
      { name: 'Prompt优化', importance: 68 },
      { name: '活动策划', importance: 65 },
      { name: '用户洞察', importance: 75 },
    ],
    infoSOP: {
      books: [
        { title: '《增长黑客》', reason: '理解用户增长的核心方法论' },
        { title: '《运营之光》', reason: '运营思维和体系搭建经典' },
        { title: '《AI新生：破解人机共生密码》', reason: '理解AI时代的产品与用户关系' },
      ],
      communities: [
        { name: '即刻 - AI运营圈', url: 'https://okjk.co', description: 'AI运营从业者交流' },
        { name: '运营研究社', url: '#', description: '运营人学习和交流平台' },
        { name: 'Product Hunt', url: 'https://producthunt.com', description: '发现最新AI产品和运营灵感' },
      ],
      courses: [
        { name: 'AI产品运营实战', platform: '三节课', description: '面向AI场景的运营课程' },
        { name: '增长产品经理实战', platform: '极客时间', description: '数据驱动的增长策略' },
        { name: 'AI工具使用全攻略', platform: 'B站', description: '免费学习各类AI工具的使用方法' },
      ],
      tools: [
        { name: '各类AI产品', description: '深度使用ChatGPT、Claude等，积累产品体感' },
        { name: '飞书/Notion', description: '协作和知识管理工具' },
        { name: 'GrowingIO/神策', description: '用户行为分析工具' },
        { name: 'Canva AI', description: 'AI辅助的运营设计工具' },
      ],
      people: [
        { name: '黄有璨', role: '运营教育专家', why: '运营方法论体系化思考' },
        { name: '李笑来', role: '投资人/教育者', why: 'AI时代的学习方法论' },
        { name: '刘飞', role: '产品专家', why: '产品与运营的结合思考' },
      ],
    },
  }
}

function getGenericRoleData(targetRole: string, targetIndustry: string): RoleData {
  return {
    overview: `${targetRole}是${targetIndustry}领域的核心岗位之一，负责将专业能力转化为实际业务价值。随着行业数字化转型和AI技术渗透，该岗位的能力要求正在快速演进，既需要扎实的专业基础，也需要对新技术保持敏感度和学习能力。当前市场对该方向人才的需求持续增长。`,
    marketSize: `${targetIndustry}市场规模持续扩大`,
    growthRate: '行业年增长率15-30%',
    keyPlayers: ['行业头部企业', '创新型公司', '传统企业数字化转型部门', '咨询公司'],
    trends: [
      'AI工具正在重塑工作方式和效率',
      '跨学科复合型人才越来越受欢迎',
      '远程协作和全球化团队成为常态',
      '数据驱动决策成为基础能力要求',
    ],
    coreRoles: [
      { title: targetRole, description: `${targetIndustry}领域的核心执行岗位` },
      { title: `高级${targetRole}`, description: '具备独立负责项目的能力' },
      { title: `${targetRole}主管`, description: '团队管理和策略制定' },
      { title: '相关顾问/专家', description: '行业咨询和战略规划' },
    ],
    salaryRange: '12K-35K/月（一线城市，因经验而异）',
    entryBarrier: '中等 - 需要相关基础知识和实践经验',
    requiredSkills: [
      { name: '专业知识', importance: 88 },
      { name: '项目管理', importance: 75 },
      { name: '数据分析', importance: 70 },
      { name: '沟通协作', importance: 80 },
      { name: 'AI工具使用', importance: 65 },
      { name: '行业洞察', importance: 72 },
      { name: '学习能力', importance: 85 },
      { name: '问题解决', importance: 78 },
    ],
    infoSOP: {
      books: [
        { title: `${targetIndustry}行业入门经典书籍`, reason: '建立系统的行业基础认知' },
        { title: '《学会提问》', reason: '培养批判性思维，快速判断信息价值' },
        { title: '《远见：如何规划职业生涯3大阶段》', reason: '职业规划的底层逻辑' },
      ],
      communities: [
        { name: '脉脉', url: 'https://maimai.cn', description: '职场社交，找到行业内人士交流' },
        { name: '知乎相关话题', url: 'https://zhihu.com', description: '搜索行业相关问题和高质量回答' },
        { name: 'LinkedIn', url: 'https://linkedin.com', description: '关注行业领袖和趋势' },
      ],
      courses: [
        { name: `${targetRole}入门课程`, platform: '极客时间/得到', description: '系统入门学习' },
        { name: 'AI时代的职场技能', platform: 'Coursera', description: '了解AI如何改变工作方式' },
        { name: '沟通与表达', platform: '得到', description: '提升职场软技能' },
      ],
      tools: [
        { name: 'ChatGPT / Claude', description: 'AI助手，提升工作效率和学习速度' },
        { name: '飞书/钉钉', description: '协作办公平台' },
        { name: '相关专业工具', description: `${targetRole}岗位常用的专业软件` },
        { name: 'Notion', description: '个人知识管理和学习笔记' },
      ],
      people: [
        { name: '行业KOL', role: '内容创作者', why: '关注其公众号/视频号，获取行业洞察' },
        { name: '目标公司在职员工', role: '从业者', why: '通过脉脉或LinkedIn联系，进行信息面谈' },
        { name: '行业猎头', role: '人才顾问', why: '了解真实的市场需求和薪资水平' },
      ],
    },
  }
}