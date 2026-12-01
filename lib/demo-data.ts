export type EvidenceKind = "fact" | "experience" | "value" | "prediction";
export type EvidenceStance = "support" | "challenge" | "context";

export interface Axis {
  id: string;
  label: string;
  leftLabel: string;
  rightLabel: string;
  leftDetail: string;
  rightDetail: string;
  leftDelta: number;
  rightDelta: number;
}

export interface Outcome {
  id: string;
  maxScore: number;
  eyebrow: string;
  title: string;
  summary: string;
  confidence: number;
  flip: string;
  tone: "stable" | "conditional" | "volatile";
}

export interface Evidence {
  id: string;
  type: EvidenceKind;
  stance: EvidenceStance;
  title: string;
  summary: string;
  sourceTitle: string;
  sourceQuery: string;
  sourceKind: "知乎讨论" | "公开资料";
  date: string;
  strength: 1 | 2 | 3;
}

export interface CaseStudy {
  id: string;
  navLabel: string;
  title: string;
  question: string;
  subtitle: string;
  domain: string;
  updatedAt: string;
  axes: Axis[];
  outcomes: Outcome[];
  evidence: Evidence[];
}

export const EVIDENCE_LABELS: Record<EvidenceKind, string> = {
  fact: "事实",
  experience: "经验",
  value: "价值",
  prediction: "预测"
};

export const STANCE_LABELS: Record<EvidenceStance, string> = {
  support: "支持",
  challenge: "反驳",
  context: "补充条件"
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "ai-programmer",
    navLabel: "AI 与程序员",
    title: "AI 会先取代哪类程序员？",
    question: "AI 会先取代哪类程序员？",
    subtitle: "把“取代程序员”拆成任务、组织与时间三个条件。",
    domain: "职业与技术",
    updatedAt: "2026.11.30",
    axes: [
      {
        id: "task",
        label: "工作内容",
        leftLabel: "执行型 CRUD",
        rightLabel: "责任型系统",
        leftDetail: "需求边界清晰，结果容易即时验证",
        rightDetail: "需要承担架构、业务与线上后果",
        leftDelta: 12,
        rightDelta: -12
      },
      {
        id: "adoption",
        label: "组织使用 AI 的方式",
        leftLabel: "辅助补全",
        rightLabel: "深度嵌入流程",
        leftDetail: "AI 只参与局部代码生成",
        rightDetail: "AI 进入需求、测试、审查与发布",
        leftDelta: -6,
        rightDelta: 8
      },
      {
        id: "horizon",
        label: "观察周期",
        leftLabel: "未来 1 年",
        rightLabel: "未来 5 年",
        leftDetail: "更关注当下岗位是否立即消失",
        rightDetail: "更关注岗位职责如何重新分配",
        leftDelta: -7,
        rightDelta: 10
      }
    ],
    outcomes: [
      {
        id: "low-exposure",
        maxScore: 39,
        eyebrow: "短期低暴露",
        title: "先变化的是任务，不是岗位名称",
        summary:
          "在这个条件下，AI 更可能先吃掉重复编码、样板测试和常规排错，暂时难以独立承担系统责任。",
        confidence: 71,
        flip: "如果把观察周期拉长到 5 年，并让 AI 深度进入发布流程，岗位边界会明显松动。",
        tone: "stable"
      },
      {
        id: "rewritten",
        maxScore: 65,
        eyebrow: "岗位重写",
        title: "中间层工作最先被重新定价",
        summary:
          "初级执行、基础联调和重复测试会被压缩；能把业务约束写成规格、审查 AI 产出并承担结果的人反而更稀缺。",
        confidence: 78,
        flip: "决定方向的关键不是语言，而是工作是否包含责任、复杂约束和无法直接验证的取舍。",
        tone: "conditional"
      },
      {
        id: "high-exposure",
        maxScore: 100,
        eyebrow: "高暴露",
        title: "任务稳定的执行岗最先承压",
        summary:
          "当工作高度模板化、反馈及时，组织又把 AI 嵌入完整交付流程时，团队会先减少这类岗位数量，而不是先裁掉架构责任。",
        confidence: 66,
        flip: "如果岗位开始承担业务判断、跨团队协调和线上责任，结论会向“低暴露”移动。",
        tone: "volatile"
      }
    ],
    evidence: [
      {
        id: "ai-fact-1",
        type: "fact",
        stance: "support",
        title: "岗位变化先表现为任务拆分",
        summary:
          "公开讨论普遍区分“写代码”与“定义问题、审查结果、承担上线责任”，两者被自动化的速度不同。",
        sourceTitle: "知乎讨论：AI 编程工具会如何改变开发工作",
        sourceQuery: "AI 编程工具 程序员 工作内容 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 3
      },
      {
        id: "ai-exp-1",
        type: "experience",
        stance: "support",
        title: "AI 对样板代码收益最高",
        summary:
          "多位开发者在实践复盘中提到，样板代码、单测初稿和文档整理最先被 AI 加速，涉及历史包袱的任务仍需人工判断。",
        sourceTitle: "知乎讨论：日常开发中哪些任务最适合交给 AI",
        sourceQuery: "开发者 AI 写代码 效率 经验 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "ai-value-1",
        type: "value",
        stance: "context",
        title: "“取代”包含两种不同判断",
        summary:
          "有人认为减少岗位数量才算取代，也有人认为岗位职责发生根本变化就算取代。先统一这个问题，才能比较观点。",
        sourceTitle: "知乎讨论：怎样才算被 AI 取代",
        sourceQuery: "AI 取代 程序员 岗位 定义 知乎",
        sourceKind: "知乎讨论",
        date: "2026.10",
        strength: 2
      },
      {
        id: "ai-pred-1",
        type: "prediction",
        stance: "challenge",
        title: "责任链条会成为替代边界",
        summary:
          "系统越接近真实业务和线上风险，越需要明确谁对失败负责，这部分责任暂时不容易完整转移给模型。",
        sourceTitle: "知乎讨论：AI 能否承担线上系统责任",
        sourceQuery: "AI 程序员 线上责任 架构 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "ai-fact-2",
        type: "fact",
        stance: "challenge",
        title: "组织采用速度并不一致",
        summary:
          "团队的数据权限、审查制度和发布流程会显著影响 AI 能进入哪一段开发链路。",
        sourceTitle: "全网检索：企业 AI 编程工具采用流程",
        sourceQuery: "企业 AI 编程工具 代码审查 发布流程",
        sourceKind: "公开资料",
        date: "2026.11",
        strength: 3
      },
      {
        id: "ai-exp-2",
        type: "experience",
        stance: "challenge",
        title: "复杂项目仍需要问题定义者",
        summary:
          "项目越大，真正稀缺的往往是把模糊需求转换成可验收约束、能从系统层面排错的人。",
        sourceTitle: "知乎讨论：AI 时代高级工程师的核心能力",
        sourceQuery: "AI 时代 高级工程师 核心能力 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "ai-value-2",
        type: "value",
        stance: "context",
        title: "企业可能选择人机协作而非直接裁员",
        summary:
          "裁员是组织选择，不是技术必然。业务增长、合规要求和团队结构调整都会改变最终结果。",
        sourceTitle: "知乎讨论：AI 提效之后公司会减人吗",
        sourceQuery: "AI 提效 裁员 程序员 知乎",
        sourceKind: "知乎讨论",
        date: "2026.10",
        strength: 2
      },
      {
        id: "ai-pred-2",
        type: "prediction",
        stance: "support",
        title: "入门岗位的筛选标准会提高",
        summary:
          "即使岗位数量不立即减少，只会完成单一编码任务的新人也会面对更高的交付要求。",
        sourceTitle: "全网检索：AI 对初级开发者招聘要求的影响",
        sourceQuery: "AI 初级程序员 招聘 要求",
        sourceKind: "公开资料",
        date: "2026.11",
        strength: 2
      }
    ]
  },
  {
    id: "rent-or-buy",
    navLabel: "买房与租房",
    title: "年轻人应该先买房还是先租房？",
    question: "年轻人应该先买房还是先租房？",
    subtitle: "不比较抽象的“买房好”，只比较你真实的居住年限和现金流。",
    domain: "居住与财务",
    updatedAt: "2026.11.29",
    axes: [
      {
        id: "horizon",
        label: "计划居住年限",
        leftLabel: "3 年以内",
        rightLabel: "8 年以上",
        leftDetail: "更重视流动性",
        rightDetail: "更重视稳定性与交易成本摊薄",
        leftDelta: -15,
        rightDelta: 15
      },
      {
        id: "capital",
        label: "首付与应急金",
        leftLabel: "勉强够首付",
        rightLabel: "仍有安全垫",
        leftDetail: "现金流抗风险能力低",
        rightDetail: "能承受装修、利率和生活变化",
        leftDelta: -12,
        rightDelta: 12
      },
      {
        id: "location",
        label: "城市与流动性",
        leftLabel: "一线且可能换城",
        rightLabel: "长期定居",
        leftDetail: "工作与家庭计划仍可能迁移",
        rightDetail: "城市、通勤和家庭安排较稳定",
        leftDelta: -10,
        rightDelta: 10
      }
    ],
    outcomes: [
      {
        id: "rent-first",
        maxScore: 39,
        eyebrow: "先租更合理",
        title: "不要用低流动性资产换短暂稳定",
        summary:
          "在居住周期短、现金流紧张且仍可能换城的条件下，租房的灵活性和较低启动成本更重要。",
        confidence: 74,
        flip: "如果计划在同一城市稳定居住 8 年以上，并且首付后仍留有安全垫，买房的比较优势会上升。",
        tone: "stable"
      },
      {
        id: "calculate",
        maxScore: 64,
        eyebrow: "先算持有成本",
        title: "买房和租房都不是自动正确的答案",
        summary:
          "这个条件组合下，首付、月供、机会成本、通勤和换房成本需要放在同一张表里比较，不能只看租金是否“帮房东还贷”。",
        confidence: 69,
        flip: "最敏感的变量通常不是房价本身，而是你预计住多久、首付是否透支应急金。",
        tone: "conditional"
      },
      {
        id: "buy-when-ready",
        maxScore: 100,
        eyebrow: "条件满足再买",
        title: "买房更像购买长期稳定性",
        summary:
          "当居住稳定、现金流有余量、城市选择明确时，买房的主要收益是确定性和使用价值，而不是短期投资回报。",
        confidence: 76,
        flip: "如果工作可能迁移或首付需要借遍亲友，即使长期看好城市，也应该重新回到“先租”分支。",
        tone: "stable"
      }
    ],
    evidence: [
      {
        id: "home-exp-1",
        type: "experience",
        stance: "context",
        title: "真实比较需要把交易成本摊进去",
        summary:
          "税费、中介费、装修、家具和未来出售成本都会被居住年限摊薄，短住时的影响远大于长住。",
        sourceTitle: "知乎讨论：买房持有成本怎么计算",
        sourceQuery: "买房 租房 持有成本 居住年限 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 3
      },
      {
        id: "home-fact-1",
        type: "fact",
        stance: "support",
        title: "租房的核心价值是流动性",
        summary:
          "当工作地点、家庭计划或收入仍有较大不确定性时，租房把一部分风险留在了可调整空间里。",
        sourceTitle: "知乎讨论：年轻时租房最大的收益是什么",
        sourceQuery: "年轻人 租房 流动性 知乎",
        sourceKind: "知乎讨论",
        date: "2026.10",
        strength: 2
      },
      {
        id: "home-value-1",
        type: "value",
        stance: "context",
        title: "“稳定”对不同人不是同一件事",
        summary:
          "有人把稳定理解为不搬家，有人理解为不被月供约束。没有先说清价值排序，就无法比较两个方案。",
        sourceTitle: "知乎讨论：租房没有安全感还是买房没有自由",
        sourceQuery: "租房 安全感 买房 自由 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "home-pred-1",
        type: "prediction",
        stance: "challenge",
        title: "不要默认房价上涨会覆盖全部成本",
        summary:
          "把自住房当作高确定性投资收益，会把居住决策变成单一押注；未来价格、利率与流动性都不确定。",
        sourceTitle: "知乎讨论：自住房到底算不算投资",
        sourceQuery: "自住房 投资 属性 房价 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "home-fact-2",
        type: "fact",
        stance: "support",
        title: "首付后的应急金是关键约束",
        summary:
          "现金流安全垫决定你能否承受收入变化、装修超支和家庭突发支出，不能只看首付能否凑齐。",
        sourceTitle: "全网检索：家庭购房应急金与负债比例",
        sourceQuery: "购房 首付 应急金 负债比例",
        sourceKind: "公开资料",
        date: "2026.11",
        strength: 3
      },
      {
        id: "home-exp-2",
        type: "experience",
        stance: "challenge",
        title: "月供压力会改变生活选择",
        summary:
          "不少讨论都把“不敢换工作、不敢休息”视为月供过高后的隐性成本，这部分很少出现在简单收益比较里。",
        sourceTitle: "知乎讨论：高月供对职业选择的影响",
        sourceQuery: "高月供 换工作 职业选择 知乎",
        sourceKind: "知乎讨论",
        date: "2026.10",
        strength: 2
      },
      {
        id: "home-value-2",
        type: "value",
        stance: "context",
        title: "城市选择比单套房产更重要",
        summary:
          "长期定居意味着把职业、家庭和公共服务都绑定在同一个城市，这个决定高于买房与租房的工具选择。",
        sourceTitle: "知乎讨论：年轻人如何判断是否定居一座城市",
        sourceQuery: "年轻人 定居 城市 判断 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "home-pred-2",
        type: "prediction",
        stance: "support",
        title: "租购选择会越来越依赖个人现金流",
        summary:
          "在价格和利率波动更大的环境里，固定面积的租购对比会逐渐让位于对个人现金流和流动性的评估。",
        sourceTitle: "全网检索：住房市场与租购选择变化",
        sourceQuery: "住房市场 租购选择 流动性",
        sourceKind: "公开资料",
        date: "2026.11",
        strength: 1
      }
    ]
  },
  {
    id: "tier-one-or-two",
    navLabel: "一线与二线",
    title: "去一线城市还是回二线城市？",
    question: "去一线城市还是回二线城市？",
    subtitle: "城市不是标签，它对应的是岗位密度、生活成本和支持网络。",
    domain: "城市与职业",
    updatedAt: "2026.11.28",
    axes: [
      {
        id: "stage",
        label: "职业阶段",
        leftLabel: "先积累履历",
        rightLabel: "先稳定生活",
        leftDetail: "更看重机会密度和行业上限",
        rightDetail: "更看重可预期的时间与成本",
        leftDelta: 8,
        rightDelta: -8
      },
      {
        id: "risk",
        label: "风险承受力",
        leftLabel: "能试错 2-3 年",
        rightLabel: "需要立即稳定",
        leftDetail: "可以接受跳槽、搬家与收入波动",
        rightDetail: "现金流和家庭责任约束更强",
        leftDelta: 10,
        rightDelta: -10
      },
      {
        id: "support",
        label: "本地支持网络",
        leftLabel: "没有现成支持",
        rightLabel: "家庭可提供支持",
        leftDetail: "租房、育儿和照料成本更高",
        rightDetail: "生活协作和时间弹性更好",
        leftDelta: -6,
        rightDelta: 6
      }
    ],
    outcomes: [
      {
        id: "second-tier",
        maxScore: 38,
        eyebrow: "二线更匹配",
        title: "用更低成本换更稳定的职业积累",
        summary:
          "当你更需要稳定、有本地支持、并且目标行业在二线也有足够岗位时，不必为了城市符号承担额外成本。",
        confidence: 73,
        flip: "如果目标行业只在少数一线城市形成密度，或者你仍处于必须靠机会数量试错的阶段，结论会转向一线。",
        tone: "stable"
      },
      {
        id: "stage-dependent",
        maxScore: 65,
        eyebrow: "按阶段选择",
        title: "先看行业密度，再看生活成本",
        summary:
          "这个条件组合没有绝对优劣。更有效的问题是：目标岗位在一线和二线的数量、质量与迁回成本差多少。",
        confidence: 67,
        flip: "一旦明确三年内的职业主线，答案通常由岗位密度和项目机会决定，而不是城市排名。",
        tone: "conditional"
      },
      {
        id: "tier-one",
        maxScore: 100,
        eyebrow: "一线更匹配",
        title: "把高成本当作机会密度溢价",
        summary:
          "在能承受试错、目标行业集中、且家庭支持可用的条件下，一线城市提供的是更高频的换岗、合作和项目曝光。",
        confidence: 72,
        flip: "如果两年后岗位密度没有转化为作品、收入或网络，继续留在一线的理由需要重新计算。",
        tone: "volatile"
      }
    ],
    evidence: [
      {
        id: "city-fact-1",
        type: "fact",
        stance: "support",
        title: "城市差异首先体现在机会密度",
        summary:
          "同一岗位在不同城市的数量、业务类型和晋升通道不同，单纯比较平均工资会漏掉换岗频率。",
        sourceTitle: "知乎讨论：一线城市给年轻人最大的资源是什么",
        sourceQuery: "一线城市 年轻人 机会密度 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 3
      },
      {
        id: "city-exp-1",
        type: "experience",
        stance: "challenge",
        title: "高薪不等于可支配收入更高",
        summary:
          "房租、通勤、餐饮和时间的组合成本会侵蚀一部分收入优势，真实购买力需要按生活方式重算。",
        sourceTitle: "知乎讨论：一线城市高薪为什么存不下钱",
        sourceQuery: "一线城市 高薪 存钱 生活成本 知乎",
        sourceKind: "知乎讨论",
        date: "2026.10",
        strength: 2
      },
      {
        id: "city-value-1",
        type: "value",
        stance: "context",
        title: "“见识”本身也是收益",
        summary:
          "有人把城市经历视为能力和网络投资，也有人更看重家庭时间。这个取舍无法只靠收入证明。",
        sourceTitle: "知乎讨论：去大城市到底在买什么",
        sourceQuery: "大城市 年轻人 见识 网络 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "city-pred-1",
        type: "prediction",
        stance: "context",
        title: "远程协作正在改变部分岗位",
        summary:
          "如果岗位能远程交付，地理位置的约束会下降；但需要高频线下协作和资源的职业仍然集中。",
        sourceTitle: "全网检索：远程办公与城市选择",
        sourceQuery: "远程办公 城市选择 职业机会",
        sourceKind: "公开资料",
        date: "2026.11",
        strength: 2
      },
      {
        id: "city-fact-2",
        type: "fact",
        stance: "support",
        title: "回二线也可能保留一线连接",
        summary:
          "远程项目、行业社群和短期出差可以让一部分人保留机会连接，同时降低固定生活成本。",
        sourceTitle: "知乎讨论：回二线后如何保留行业机会",
        sourceQuery: "二线城市 远程 行业机会 知乎",
        sourceKind: "知乎讨论",
        date: "2026.10",
        strength: 2
      },
      {
        id: "city-exp-2",
        type: "experience",
        stance: "challenge",
        title: "试用期与租房成本要一起看",
        summary:
          "一线的高机会也伴随更高试错成本，尤其在需要频繁跳槽、通勤和重新租房的阶段。",
        sourceTitle: "知乎讨论：年轻人去大城市前应该准备多少钱",
        sourceQuery: "去一线城市 租房 成本 准备 知乎",
        sourceKind: "知乎讨论",
        date: "2026.10",
        strength: 2
      },
      {
        id: "city-value-2",
        type: "value",
        stance: "context",
        title: "家庭支持会改变同一收入的结果",
        summary:
          "住房、育儿与照护支持不同，同样的工资在两个家庭里会呈现完全不同的可支配时间。",
        sourceTitle: "知乎讨论：回老家发展和家庭支持",
        sourceQuery: "回二线城市 家庭支持 工作 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "city-pred-2",
        type: "prediction",
        stance: "challenge",
        title: "城市选择不应该一次绑定终身",
        summary:
          "职业早期更像分段实验，多数选择可以在两三年后调整。把一次迁居理解为永久决定会放大焦虑。",
        sourceTitle: "知乎讨论：城市选择是不是一锤定音",
        sourceQuery: "城市选择 职业早期 试错 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 1
      }
    ]
  },
  {
    id: "graduate-school",
    navLabel: "读研与工作",
    title: "现在读研还是先工作？",
    question: "现在读研还是先工作？",
    subtitle: "读研不是学历问题，而是三年时间、岗位门槛和方向确定性的交换。",
    domain: "教育与职业",
    updatedAt: "2026.11.27",
    axes: [
      {
        id: "field",
        label: "目标方向",
        leftLabel: "实践更快的方向",
        rightLabel: "研究门槛高的方向",
        leftDetail: "岗位更看项目与作品",
        rightDetail: "岗位明确要求研究训练或学历门槛",
        leftDelta: -10,
        rightDelta: 12
      },
      {
        id: "goal",
        label: "下一阶段目标",
        leftLabel: "尽快进入行业",
        rightLabel: "建立研究能力",
        leftDetail: "偏好真实项目和职业反馈",
        rightDetail: "希望系统补齐理论与实验能力",
        leftDelta: -8,
        rightDelta: 10
      },
      {
        id: "cost",
        label: "机会成本",
        leftLabel: "已有明确岗位",
        rightLabel: "岗位选择较少",
        leftDetail: "工作机会能提供高质量反馈",
        rightDetail: "继续学习可能打开更多入口",
        leftDelta: -12,
        rightDelta: 8
      }
    ],
    outcomes: [
      {
        id: "work-first",
        maxScore: 38,
        eyebrow: "先工作更合理",
        title: "先把真实反馈拿到手",
        summary:
          "目标方向重实践、已有明确岗位、并且研究训练不是硬门槛时，立刻进入项目现场通常能更快校准方向。",
        confidence: 72,
        flip: "如果目标岗位开始系统要求研究经历，或者你连续工作后仍缺少关键理论工具，再读研的收益会上升。",
        tone: "stable"
      },
      {
        id: "goal-dependent",
        maxScore: 64,
        eyebrow: "先问读研目的",
        title: "不要为了延迟选择而读研",
        summary:
          "当目标还不清晰时，读研可能是积累，也可能只是推迟决策。关键是能否说出三年后多出的具体能力。",
        confidence: 66,
        flip: "把“多一个学历”替换成“多哪项能力、进入哪类岗位”，答案会清楚很多。",
        tone: "conditional"
      },
      {
        id: "research-first",
        maxScore: 100,
        eyebrow: "读研更匹配",
        title: "用三年换研究门槛与方向确定性",
        summary:
          "当岗位明确要求研究训练、你希望系统建立方法能力，且当前工作机会缺少这种积累路径时，读研具有清晰回报。",
        confidence: 74,
        flip: "如果导师、课题和产出无法支撑目标岗位，学历本身不能自动兑现；这时先工作并边做项目可能更有效。",
        tone: "stable"
      }
    ],
    evidence: [
      {
        id: "grad-fact-1",
        type: "fact",
        stance: "support",
        title: "学历门槛要按岗位而不是行业判断",
        summary:
          "同一行业内，研究岗、算法岗和业务岗对学历与实践的要求差异很大，不能用行业平均值代替具体招聘条件。",
        sourceTitle: "知乎讨论：哪些岗位真的必须读研",
        sourceQuery: "哪些岗位必须读研 招聘 要求 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 3
      },
      {
        id: "grad-exp-1",
        type: "experience",
        stance: "challenge",
        title: "研究生阶段的质量差异很大",
        summary:
          "导师、课题、项目和实验室资源会显著影响三年产出，不能只用是否录取来判断收益。",
        sourceTitle: "知乎讨论：读研三年最大的差别是什么",
        sourceQuery: "读研 导师 课题 产出 经验 知乎",
        sourceKind: "知乎讨论",
        date: "2026.10",
        strength: 2
      },
      {
        id: "grad-value-1",
        type: "value",
        stance: "context",
        title: "时间成本属于个人选择",
        summary:
          "对有人来说三年换取研究方向是值得的，对另一些人来说提前工作的项目复利更高。没有统一价格。",
        sourceTitle: "知乎讨论：读研和工作的时间价值怎么比较",
        sourceQuery: "读研 工作 机会成本 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "grad-pred-1",
        type: "prediction",
        stance: "challenge",
        title: "学历红利会越来越依赖具体能力",
        summary:
          "学历仍能提供筛选入口，但长期回报更依赖研究训练能否转化为项目、论文、方法或解决问题的能力。",
        sourceTitle: "全网检索：研究生就业与能力要求变化",
        sourceQuery: "研究生就业 能力要求 学历红利",
        sourceKind: "公开资料",
        date: "2026.11",
        strength: 2
      },
      {
        id: "grad-fact-2",
        type: "fact",
        stance: "support",
        title: "已有岗位反馈能降低选择成本",
        summary:
          "真实工作能暴露你缺少的是理论、项目、网络还是学历，从而让继续学习的目标更具体。",
        sourceTitle: "知乎讨论：工作后读研和应届读研的差别",
        sourceQuery: "工作后读研 应届读研 差别 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "grad-exp-2",
        type: "experience",
        stance: "challenge",
        title: "用考研逃避求职会放大成本",
        summary:
          "如果动机主要是推迟面对就业市场，读研不会自动消除原来的问题，可能只是把决策推迟三年。",
        sourceTitle: "知乎讨论：为了逃避就业去读研值得吗",
        sourceQuery: "逃避就业 读研 值得吗 知乎",
        sourceKind: "知乎讨论",
        date: "2026.10",
        strength: 2
      },
      {
        id: "grad-value-2",
        type: "value",
        stance: "context",
        title: "家庭经济约束必须显式写出",
        summary:
          "脱产学习、城市迁移和家庭负担会改变同一选择的实际代价，不应被“投资自己”一句带过。",
        sourceTitle: "知乎讨论：家庭条件一般还要不要读研",
        sourceQuery: "家庭条件 一般 读研 知乎",
        sourceKind: "知乎讨论",
        date: "2026.11",
        strength: 2
      },
      {
        id: "grad-pred-2",
        type: "prediction",
        stance: "support",
        title: "读研之后仍需要项目作品",
        summary:
          "即使进入研究门槛较高的岗位，面试和试用期仍会检查你能否把知识变成可验证的产出。",
        sourceTitle: "全网检索：硕士求职的项目与研究成果要求",
        sourceQuery: "硕士求职 项目成果 研究能力",
        sourceKind: "公开资料",
        date: "2026.11",
        strength: 2
      }
    ]
  }
];

export function scoreChoices(caseStudy: CaseStudy, choices: number[]) {
  return Math.max(
    0,
    Math.min(
      100,
      caseStudy.axes.reduce(
        (score, axis, index) =>
          score + (choices[index] === 1 ? axis.rightDelta : axis.leftDelta),
        50
      )
    )
  );
}

export function outcomeForScore(caseStudy: CaseStudy, score: number) {
  return (
    caseStudy.outcomes.find((outcome) => score <= outcome.maxScore) ??
    caseStudy.outcomes[caseStudy.outcomes.length - 1]
  );
}

export function zhihuSearchUrl(query: string) {
  return `https://www.zhihu.com/search?type=content&q=${encodeURIComponent(query)}`;
}
