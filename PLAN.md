# 因问：条件知识探索器

kind: software
deal: hero collage / nav-mega / footer-statement / close-type / surface-pairs / buttons pill / mark ring / palette swap-pastels / type urbanist
palette: swap-pastels. 冷灰蓝像研究桌的纸面，深青只出现在结论状态和主操作上，避免把知识工具做成娱乐产品。
voice: technical-dry. 短句优先，先给条件，再给结论；不使用营销口号，不制造确定性。
primary: 开始研究案例

1. workspace: 首屏实时工作台，展示问题、条件控制和动态结论；1 screen
2. evidence: pinned-chapters 证据流程，按“拆条件、检证据、看翻转”三步展开；2 screens
3. cases: 四个案例入口，显示不同主题和当前收敛方向；1 screen
4. method: 证据分层与来源规则，解释事实、经验、价值判断和预测；1 screen
5. footer: 项目信息、技术边界、GitHub 和赛事信息；1 screen

## Copy fact sheet

- What it is: 条件知识探索器
- For whom: 需要比较多方观点、又不希望直接接受单一 AI 答案的人
- What they do today: 在多个回答、搜索结果和时间线之间来回切换
- True difference: 系统先显示隐藏条件，再显示证据，最后指出结论在哪个条件下翻转
- Input: 知乎站内搜索、热榜、全网搜索、直答 Agent
- Limit: 公共静态 Demo 只开放四个预计算案例，不在浏览器中直接调用模型
- Main action: 开始研究案例

## Evidence model

- 事实：可被外部资料核验的陈述
- 经验：作者基于个人经历形成的观察
- 价值：涉及取舍和偏好，不能仅凭证据判定对错
- 预测：关于未来可能发生什么，需要单独标记不确定性

## Acceptance

- 四个案例都能切换
- 每个案例至少有两条条件轴可以操作
- 结论、证据一致度和翻转条件随条件变化
- 证据可以按事实、经验、价值和预测筛选
- 支持复制结论和导出 Markdown 研究卡
- 1440、1024、820、768、390 和 320 宽度无横向溢出
