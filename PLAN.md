# 因问研究工作台

kind: software
deal: app workspace / palette white-link-blue / type plex / buttons solid / mark initial
palette rationale: 白色工作区和暖灰侧栏适合长时间阅读，蓝色只用于当前状态与主动作；结论面板使用深墨绿形成清晰层级。
voice: technical-dry. 先显示当前问题、条件、证据和结论；不使用宣传式大标题、口号或渐进式营销段落。
primary: 导出研究卡

## Screen

1. shell: 顶部栏提供品牌、案例状态、GitHub 和导出；1 screen
2. rail: 左侧问题库、搜索、来源概览；在应用壳内滚动
3. workspace: 当前问题、条件控制、视图标签和证据画布；占据首屏主要空间
4. inspector: 右侧当前结论、翻转条件、选中证据、来源和导出操作；独立滚动

## Views

- map: 条件输入、当前判断、证据节点三栏关系图
- path: 三个条件轴沿水平路径汇入结果
- evidence: 可按事实、经验、价值和预测筛选的证据表
- method: 四类证据的判断规则与边界说明

## Mobile

- 左栏变为抽屉，由顶部菜单打开
- 工作区与结论面板上下排列
- 条件控制改为单列，所有操作目标不小于 44px
- 证据表在窄屏收起来源列，但保留标题、关系、来源和强度

## Acceptance

- 首屏不出现宣传式大标题
- 第一屏即可切换案例、调整条件、查看结论和证据
- 四个案例及 32 条证据均可访问
- 复制与 Markdown 导出正常
- 320、390、768、820、1024、1440 宽度无横向溢出和控件重叠
