"use client";

import {
  ArrowDownUp,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  GitBranch,
  Info,
  Menu,
  MessageSquareQuote,
  Network,
  Scale,
  Search,
  SlidersHorizontal,
  TrendingUp,
  X
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  CASE_STUDIES,
  EVIDENCE_LABELS,
  STANCE_LABELS,
  outcomeForScore,
  scoreChoices,
  zhihuSearchUrl,
  type CaseStudy,
  type Evidence,
  type EvidenceKind
} from "@/lib/demo-data";

type WorkspaceTab = "map" | "path" | "evidence" | "method";

const evidenceIcons = {
  fact: FileCheck2,
  experience: MessageSquareQuote,
  value: Scale,
  prediction: TrendingUp
} satisfies Record<EvidenceKind, typeof FileCheck2>;

const filters: Array<{ id: "all" | EvidenceKind; label: string }> = [
  { id: "all", label: "全部" },
  { id: "fact", label: "事实" },
  { id: "experience", label: "经验" },
  { id: "value", label: "价值" },
  { id: "prediction", label: "预测" }
];

const tabs: Array<{
  id: WorkspaceTab;
  label: string;
  icon: typeof Network;
}> = [
  { id: "map", label: "观点地图", icon: Network },
  { id: "path", label: "条件路径", icon: GitBranch },
  { id: "evidence", label: "证据列表", icon: FileCheck2 },
  { id: "method", label: "判断方法", icon: BookOpen }
];

function EvidenceIcon({ type, size = 16 }: { type: EvidenceKind; size?: number }) {
  const Icon = evidenceIcons[type];
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}

function SourceBadge({ evidence }: { evidence: Evidence }) {
  return (
    <span className="source-badge">
      <span>{evidence.sourceKind}</span>
      <span>{evidence.date}</span>
    </span>
  );
}

function ConfidenceMeter({ value }: { value: number }) {
  return (
    <div className="confidence-meter" aria-label={`证据一致度 ${value}%`}>
      <div className="confidence-meter__head">
        <span>证据一致度</span>
        <strong>{value}%</strong>
      </div>
      <div className="confidence-meter__track">
        <span style={{ width: `${value}%` }} />
      </div>
      <p>按当前来源分布计算，不代表事实概率</p>
    </div>
  );
}

function ConditionBar({
  caseStudy,
  choices,
  onChoice
}: {
  caseStudy: CaseStudy;
  choices: number[];
  onChoice: (axisIndex: number, choice: number) => void;
}) {
  return (
    <div className="condition-bar" aria-label="判断条件">
      <div className="condition-bar__title">
        <SlidersHorizontal size={15} aria-hidden="true" />
        <span>调整条件</span>
      </div>
      <div className="condition-row">
        {caseStudy.axes.map((axis, index) => (
          <div className="condition-control" key={axis.id}>
            <span className="condition-control__label">{axis.label}</span>
            <div className="segmented-control" role="group" aria-label={axis.label}>
              <button
                type="button"
                className={choices[index] === 0 ? "is-active" : ""}
                aria-pressed={choices[index] === 0}
                onClick={() => onChoice(index, 0)}
                title={axis.leftDetail}
              >
                {axis.leftLabel}
              </button>
              <button
                type="button"
                className={choices[index] === 1 ? "is-active" : ""}
                aria-pressed={choices[index] === 1}
                onClick={() => onChoice(index, 1)}
                title={axis.rightDetail}
              >
                {axis.rightLabel}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ViewMap({
  caseStudy,
  choices,
  outcome,
  selectedEvidence,
  onSelectEvidence
}: {
  caseStudy: CaseStudy;
  choices: number[];
  outcome: ReturnType<typeof outcomeForScore>;
  selectedEvidence: Evidence;
  onSelectEvidence: (id: string) => void;
}) {
  const groupedEvidence = ["support", "challenge", "context"].map((stance) => ({
    stance,
    items: caseStudy.evidence.filter((item) => item.stance === stance)
  }));

  return (
    <div className="map-view">
      <div className="map-column map-column--conditions">
        <div className="map-column__head">
          <span>条件输入</span>
          <strong>{caseStudy.axes.length} 个变量</strong>
        </div>
        <div className="map-node-list">
          {caseStudy.axes.map((axis, index) => (
            <div
              className="map-condition-node"
              key={axis.id}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong>{axis.label}</strong>
                <small>{choices[index] === 0 ? axis.leftLabel : axis.rightLabel}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="map-column map-column--conclusion">
        <div className="map-column__head">
          <span>当前判断</span>
          <strong>{outcome.eyebrow}</strong>
        </div>
        <div className={`map-conclusion map-conclusion--${outcome.tone}`}>
          <span className="map-conclusion__status">
            <span className="signal-dot" />
            {outcome.confidence}% 一致
          </span>
          <h3>{outcome.title}</h3>
          <p>{outcome.summary}</p>
          <div className="map-conclusion__flip">
            <ArrowDownUp size={15} aria-hidden="true" />
            <span>{outcome.flip}</span>
          </div>
        </div>
      </div>

      <div className="map-column map-column--evidence">
        <div className="map-column__head">
          <span>证据节点</span>
          <strong>{caseStudy.evidence.length} 条</strong>
        </div>
        <div className="evidence-groups">
          {groupedEvidence.map((group) => (
            <div className="evidence-group" key={group.stance}>
              <div className="evidence-group__title">
                <span className={`stance-dot stance-dot--${group.stance}`} />
                {STANCE_LABELS[group.stance as keyof typeof STANCE_LABELS]}
                <b>{group.items.length}</b>
              </div>
              {group.items.slice(0, 2).map((item) => (
                <button
                  type="button"
                  className={
                    selectedEvidence.id === item.id
                      ? "evidence-link is-active"
                      : "evidence-link"
                  }
                  key={item.id}
                  onClick={() => onSelectEvidence(item.id)}
                >
                  <EvidenceIcon type={item.type} />
                  <span>{item.title}</span>
                  <ChevronRight size={14} />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PathView({
  caseStudy,
  choices,
  outcome
}: {
  caseStudy: CaseStudy;
  choices: number[];
  outcome: ReturnType<typeof outcomeForScore>;
}) {
  return (
    <div className="path-view">
      <div className="path-view__intro">
        <span className="section-label">条件路径</span>
        <p>同一个问题沿三个条件展开。右侧是当前选择得到的结果。</p>
      </div>
      <div className="path-flow">
        {caseStudy.axes.map((axis, index) => (
          <div className="path-step" key={axis.id}>
            <span className="path-step__index">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <strong>{axis.label}</strong>
              <p>{choices[index] === 0 ? axis.leftLabel : axis.rightLabel}</p>
            </div>
          </div>
        ))}
        <div className={`path-result path-result--${outcome.tone}`}>
          <span>{outcome.eyebrow}</span>
          <h3>{outcome.title}</h3>
          <p>{outcome.flip}</p>
        </div>
      </div>
    </div>
  );
}

function EvidenceTable({
  caseStudy,
  filter,
  onFilter,
  selectedId,
  onSelect
}: {
  caseStudy: CaseStudy;
  filter: "all" | EvidenceKind;
  onFilter: (filter: "all" | EvidenceKind) => void;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const rows =
    filter === "all"
      ? caseStudy.evidence
      : caseStudy.evidence.filter((item) => item.type === filter);

  return (
    <div className="evidence-table-view">
      <div className="table-toolbar">
        <div className="filter-group" aria-label="证据类型筛选">
          {filters.map((item) => (
            <button
              type="button"
              key={item.id}
              className={filter === item.id ? "filter-button is-active" : "filter-button"}
              aria-pressed={filter === item.id}
              onClick={() => onFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="table-count">{rows.length} 条结果</span>
      </div>
      <div className="evidence-table" role="list">
        <div className="evidence-table__header" aria-hidden="true">
          <span>证据</span>
          <span>关系</span>
          <span>来源</span>
          <span>强度</span>
        </div>
        {rows.map((item) => (
          <button
            type="button"
            role="listitem"
            className={selectedId === item.id ? "evidence-table__row is-active" : "evidence-table__row"}
            key={item.id}
            onClick={() => onSelect(item.id)}
          >
            <span className="evidence-table__title">
              <span className={`kind-icon kind-icon--${item.type}`}>
                <EvidenceIcon type={item.type} />
              </span>
              <span>
                <strong>{item.title}</strong>
                <small>{EVIDENCE_LABELS[item.type]}</small>
              </span>
            </span>
            <span className={`stance-label stance-label--${item.stance}`}>
              {STANCE_LABELS[item.stance]}
            </span>
            <span className="evidence-table__source">
              {item.sourceKind}
              <small>{item.date}</small>
            </span>
            <span className="strength" aria-label={`证据强度 ${item.strength}`}>
              {[1, 2, 3].map((level) => (
                <i key={level} className={level <= item.strength ? "is-filled" : ""} />
              ))}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function MethodView({ caseStudy }: { caseStudy: CaseStudy }) {
  const methods: Array<{ type: EvidenceKind; label: string; copy: string }> = [
    { type: "fact", label: "事实", copy: "可由公开资料、数据或原文核验。" },
    { type: "experience", label: "经验", copy: "来自具体经历，需要检查是否能迁移到你的条件。" },
    { type: "value", label: "价值", copy: "涉及稳定、自由、风险等取舍，不由证据替你做决定。" },
    { type: "prediction", label: "预测", copy: "关于未来，必须和已经发生的事实分开显示。" }
  ];

  return (
    <div className="method-view">
      <div className="method-view__head">
        <div>
          <span className="section-label">判断方法</span>
          <h3>证据先分层，再参与结论。</h3>
        </div>
        <p>
          当前案例共 {caseStudy.evidence.length} 条证据摘要。来源链接会回到知乎检索，不把模型摘要当作原文。
        </p>
      </div>
      <div className="method-list">
        {methods.map((item, index) => (
          <div className="method-row" key={item.type}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span className={`kind-icon kind-icon--${item.type}`}>
              <EvidenceIcon type={item.type} size={17} />
            </span>
            <strong>{item.label}</strong>
            <p>{item.copy}</p>
          </div>
        ))}
      </div>
      <div className="method-note">
        <Info size={16} />
        <span>研究卡中的一致度是证据分布的可视化，不是事实概率。</span>
      </div>
    </div>
  );
}

function Inspector({
  outcome,
  selectedEvidence,
  onCopy,
  onDownload,
  copied
}: {
  outcome: ReturnType<typeof outcomeForScore>;
  selectedEvidence: Evidence;
  onCopy: () => void;
  onDownload: () => void;
  copied: boolean;
}) {
  return (
    <aside className="inspector" aria-label="结论与证据详情">
      <div className="inspector__head">
        <span>当前结论</span>
        <span className={`status-pill status-pill--${outcome.tone}`}>{outcome.eyebrow}</span>
      </div>
      <ConfidenceMeter value={outcome.confidence} />
      <div className="inspector__conclusion">
        <h2>{outcome.title}</h2>
        <p>{outcome.summary}</p>
      </div>
      <div className="flip-callout">
        <div className="flip-callout__title">
          <ArrowDownUp size={15} />
          <span>什么会让结论改变</span>
        </div>
        <p>{outcome.flip}</p>
      </div>
      <div className="inspector__evidence">
        <div className="inspector__evidence-head">
          <span>当前证据</span>
          <span>{EVIDENCE_LABELS[selectedEvidence.type]}</span>
        </div>
        <div className="inspector__evidence-title">
          <span className={`kind-icon kind-icon--${selectedEvidence.type}`}>
            <EvidenceIcon type={selectedEvidence.type} />
          </span>
          <h3>{selectedEvidence.title}</h3>
        </div>
        <p className="inspector__evidence-copy">{selectedEvidence.summary}</p>
        <div className="evidence-meta">
          <SourceBadge evidence={selectedEvidence} />
          <a
            href={zhihuSearchUrl(selectedEvidence.sourceQuery)}
            target="_blank"
            rel="noreferrer"
          >
            打开来源
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
      <div className="inspector__actions">
        <button className="button button--primary" type="button" onClick={onCopy}>
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? "已复制" : "复制结论"}
        </button>
        <button className="button button--secondary" type="button" onClick={onDownload}>
          <Download size={15} />
          导出研究卡
        </button>
      </div>
    </aside>
  );
}

export default function YinwenApp() {
  const [activeCaseId, setActiveCaseId] = useState(CASE_STUDIES[0].id);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("map");
  const [query, setQuery] = useState("");
  const [railOpen, setRailOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState<"all" | EvidenceKind>("all");
  const [choicesByCase, setChoicesByCase] = useState<Record<string, number[]>>(
    Object.fromEntries(CASE_STUDIES.map((item) => [item.id, item.axes.map(() => 0)]))
  );
  const [selectedEvidenceByCase, setSelectedEvidenceByCase] = useState<
    Record<string, string>
  >(Object.fromEntries(CASE_STUDIES.map((item) => [item.id, item.evidence[0].id])));

  const activeCase =
    CASE_STUDIES.find((item) => item.id === activeCaseId) ?? CASE_STUDIES[0];
  const choices = choicesByCase[activeCase.id] ?? activeCase.axes.map(() => 0);
  const outcome = outcomeForScore(activeCase, scoreChoices(activeCase, choices));
  const filteredCases = CASE_STUDIES.filter((item) =>
    `${item.title}${item.domain}${item.navLabel}`.toLowerCase().includes(query.toLowerCase())
  );
  const selectedEvidence =
    activeCase.evidence.find(
      (item) => item.id === selectedEvidenceByCase[activeCase.id]
    ) ?? activeCase.evidence[0];

  const counts = {
    support: activeCase.evidence.filter((item) => item.stance === "support").length,
    challenge: activeCase.evidence.filter((item) => item.stance === "challenge").length,
    context: activeCase.evidence.filter((item) => item.stance === "context").length
  };

  const selectCase = (id: string) => {
    setActiveCaseId(id);
    setFilter("all");
    setRailOpen(false);
  };

  const setChoice = (axisIndex: number, choice: number) => {
    setChoicesByCase((current) => ({
      ...current,
      [activeCase.id]: (current[activeCase.id] ?? activeCase.axes.map(() => 0)).map(
        (value, index) => (index === axisIndex ? choice : value)
      )
    }));
  };

  const selectEvidence = (id: string) => {
    setSelectedEvidenceByCase((current) => ({
      ...current,
      [activeCase.id]: id
    }));
  };

  const copySummary = async () => {
    const summary = [
      `# ${activeCase.question}`,
      "",
      `条件：${activeCase.axes
        .map(
          (axis, index) =>
            `${axis.label}=${choices[index] === 0 ? axis.leftLabel : axis.rightLabel}`
        )
        .join("；")}`,
      "",
      `结论：${outcome.title}`,
      outcome.summary,
      `翻转条件：${outcome.flip}`,
      "",
      `当前证据：${selectedEvidence.title}`,
      selectedEvidence.summary,
      zhihuSearchUrl(selectedEvidence.sourceQuery)
    ].join("\n");
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const downloadResearchCard = () => {
    const content = [
      `# 因问研究卡：${activeCase.question}`,
      "",
      "## 条件",
      ...activeCase.axes.map(
        (axis, index) =>
          `- ${axis.label}：${choices[index] === 0 ? axis.leftLabel : axis.rightLabel}`
      ),
      "",
      `## 结论：${outcome.title}`,
      outcome.summary,
      "",
      `**翻转条件：** ${outcome.flip}`,
      "",
      "## 证据",
      ...activeCase.evidence.map(
        (item) =>
          `- [${EVIDENCE_LABELS[item.type]} / ${STANCE_LABELS[item.stance]}] ${item.title}\n  ${zhihuSearchUrl(item.sourceQuery)}`
      )
    ].join("\n");
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `yinwen-${activeCase.id}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRailOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#workspace">
        跳到工作区
      </a>

      <header className="topbar">
        <button
          type="button"
          className="icon-button topbar__menu"
          aria-label={railOpen ? "关闭问题库" : "打开问题库"}
          aria-expanded={railOpen}
          onClick={() => setRailOpen((value) => !value)}
        >
          {railOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
        <a className="brand" href="#workspace" aria-label="因问工作台">
          <span className="brand__mark">
            <GitBranch size={16} strokeWidth={2} />
          </span>
          <span className="brand__name">因问</span>
          <span className="brand__divider" />
          <span className="brand__sub">研究工作台</span>
        </a>
        <div className="topbar__status">
          <span className="status-dot" />
          <span>案例已加载</span>
        </div>
        <div className="topbar__actions">
          <a
            className="toolbar-link"
            href="https://github.com/avocado0711/yinwen"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
            <ExternalLink size={13} />
          </a>
          <button type="button" className="button button--secondary" onClick={downloadResearchCard}>
            <Download size={15} />
            导出
          </button>
        </div>
      </header>

      {railOpen && (
        <button
          type="button"
          className="rail-backdrop"
          aria-label="关闭问题库"
          onClick={() => setRailOpen(false)}
        />
      )}

      <div className="app-body">
        <aside className={railOpen ? "question-rail is-open" : "question-rail"}>
          <div className="question-rail__head">
            <div>
              <span className="section-label">问题库</span>
              <strong>{CASE_STUDIES.length} 个案例</strong>
            </div>
            <button
              type="button"
              className="icon-button question-rail__close"
              aria-label="关闭问题库"
              onClick={() => setRailOpen(false)}
            >
              <X size={17} />
            </button>
          </div>
          <label className="rail-search">
            <Search size={15} />
            <span className="sr-only">搜索案例</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索案例"
            />
          </label>
          <div className="case-list">
            {filteredCases.map((item, index) => (
              <button
                type="button"
                className={item.id === activeCase.id ? "case-list__item is-active" : "case-list__item"}
                key={item.id}
                onClick={() => selectCase(item.id)}
              >
                <span className="case-list__number">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <strong>{item.navLabel}</strong>
                  <small>{item.domain}</small>
                </span>
                {item.id === activeCase.id && <ChevronRight size={15} />}
              </button>
            ))}
          </div>
          <div className="rail-overview">
            <div className="rail-overview__head">
              <span>当前证据</span>
              <strong>{activeCase.evidence.length}</strong>
            </div>
            <dl>
              <div>
                <dt>支持</dt>
                <dd>{counts.support}</dd>
              </div>
              <div>
                <dt>反驳</dt>
                <dd>{counts.challenge}</dd>
              </div>
              <div>
                <dt>补充条件</dt>
                <dd>{counts.context}</dd>
              </div>
            </dl>
          </div>
          <div className="rail-foot">
            <Info size={14} />
            <span>摘要不是原文，来源可回到知乎检索。</span>
          </div>
        </aside>

        <div className="workspace-shell">
          <main className="workspace" id="workspace">
          <div className="workspace__header">
            <div className="workspace__title">
              <span className="section-label">公开问题 · {activeCase.domain}</span>
              <h1>{activeCase.title}</h1>
              <p>{activeCase.subtitle}</p>
            </div>
            <div className="workspace__meta">
              <span>证据更新 {activeCase.updatedAt}</span>
              <span>公开讨论</span>
            </div>
          </div>

          <ConditionBar caseStudy={activeCase} choices={choices} onChoice={setChoice} />

          <div className="workspace__tabs" role="tablist" aria-label="研究视图">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={activeTab === tab.id ? "workspace-tab is-active" : "workspace-tab"}
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <section className="workspace__content" aria-label={tabs.find((tab) => tab.id === activeTab)?.label}>
            {activeTab === "map" && (
              <ViewMap
                caseStudy={activeCase}
                choices={choices}
                outcome={outcome}
                selectedEvidence={selectedEvidence}
                onSelectEvidence={selectEvidence}
              />
            )}
            {activeTab === "path" && (
              <PathView caseStudy={activeCase} choices={choices} outcome={outcome} />
            )}
            {activeTab === "evidence" && (
              <EvidenceTable
                caseStudy={activeCase}
                filter={filter}
                onFilter={setFilter}
                selectedId={selectedEvidence.id}
                onSelect={selectEvidence}
              />
            )}
            {activeTab === "method" && <MethodView caseStudy={activeCase} />}
          </section>

          <div className="workspace__statusbar">
            <span>
              <span className="status-dot" /> 本地静态数据
            </span>
            <span>{activeCase.evidence.length} 条摘要 · 4 类证据</span>
            <span>一致度为辅助判断</span>
          </div>
          </main>

          <Inspector
            outcome={outcome}
            selectedEvidence={selectedEvidence}
            onCopy={copySummary}
            onDownload={downloadResearchCard}
            copied={copied}
          />
        </div>
      </div>
    </div>
  );
}
