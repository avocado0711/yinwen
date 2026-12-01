"use client";

import {
  ArrowRight,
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
  ShieldCheck,
  TrendingUp,
  X
} from "lucide-react";
import Script from "next/script";
import { useEffect, useMemo, useState } from "react";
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

const KIND_ICONS = {
  fact: FileCheck2,
  experience: MessageSquareQuote,
  value: Scale,
  prediction: TrendingUp
} satisfies Record<EvidenceKind, typeof FileCheck2>;

const TYPE_FILTERS: Array<{ id: "all" | EvidenceKind; label: string }> = [
  { id: "all", label: "全部" },
  { id: "fact", label: "事实" },
  { id: "experience", label: "经验" },
  { id: "value", label: "价值" },
  { id: "prediction", label: "预测" }
];

function EvidenceIcon({
  type,
  size = 16
}: {
  type: EvidenceKind;
  size?: number;
}) {
  const Icon = KIND_ICONS[type];
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}

function useActiveCase() {
  const [activeCaseId, setActiveCaseId] = useState(CASE_STUDIES[0].id);
  const activeCase =
    CASE_STUDIES.find((item) => item.id === activeCaseId) ?? CASE_STUDIES[0];
  return { activeCase, activeCaseId, setActiveCaseId };
}

function ConditionControl({
  caseStudy,
  choices,
  onChoice,
  compact = false
}: {
  caseStudy: CaseStudy;
  choices: number[];
  onChoice: (axisIndex: number, choice: number) => void;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "condition-list condition-list--compact" : "condition-list"}>
      {caseStudy.axes.map((axis, index) => (
        <div className="condition" key={axis.id}>
          <div className="condition__top">
            <span>{axis.label}</span>
            <span className="condition__scale">A / B</span>
          </div>
          <div
            className="segmented"
            role="group"
            aria-label={`${axis.label}条件选择`}
          >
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
  );
}

function BranchPreview({
  caseStudy,
  choices,
  score
}: {
  caseStudy: CaseStudy;
  choices: number[];
  score: number;
}) {
  const outcome = outcomeForScore(caseStudy, score);

  return (
    <div className="branch-preview" aria-label="当前条件路径">
      <div className="branch-preview__root">
        <span className="mono-label">QUESTION</span>
        <strong>{caseStudy.navLabel}</strong>
      </div>
      <div className="branch-preview__stem" aria-hidden="true" />
      <div className="branch-preview__axes">
        {caseStudy.axes.map((axis, index) => (
          <div className="branch-node" key={axis.id}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{choices[index] === 0 ? axis.leftLabel : axis.rightLabel}</strong>
          </div>
        ))}
      </div>
      <div className="branch-preview__stem branch-preview__stem--last" aria-hidden="true" />
      <div className={`outcome-pill outcome-pill--${outcome.tone}`}>
        <span>{outcome.eyebrow}</span>
        <strong>{outcome.title}</strong>
      </div>
    </div>
  );
}

function HeroWorkbench({
  activeCase,
  choices,
  onChoice,
  score,
  onOpenCase
}: {
  activeCase: CaseStudy;
  choices: number[];
  onChoice: (axisIndex: number, choice: number) => void;
  score: number;
  onOpenCase: () => void;
}) {
  const outcome = outcomeForScore(activeCase, score);

  return (
    <div className="workbench" data-ui="" aria-label="因问条件研究工作台">
      <div className="workbench__bar">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="workbench__path">research / {activeCase.id}</span>
        <span className="workbench__status">
          <span className="status-dot" />
          证据已对齐
        </span>
      </div>

      <div className="workbench__head">
        <div>
          <span className="mono-label">ACTIVE QUESTION</span>
          <p className="workbench__question">{activeCase.title}</p>
        </div>
        <div className="score-ring" style={{ "--score": `${score * 3.6}deg` } as React.CSSProperties}>
          <span>{outcome.confidence}</span>
          <small>一致度</small>
        </div>
      </div>

      <ConditionControl
        caseStudy={activeCase}
        choices={choices}
        onChoice={onChoice}
        compact
      />

      <div className="workbench__result">
        <div className="result-meta">
          <span className={`result-chip result-chip--${outcome.tone}`}>{outcome.eyebrow}</span>
          <span>{activeCase.evidence.length} 条证据</span>
        </div>
        <h3>{outcome.title}</h3>
        <p>{outcome.summary}</p>
      </div>

      <div className="workbench__foot">
        <BranchPreview caseStudy={activeCase} choices={choices} score={score} />
        <button className="text-action" type="button" onClick={onOpenCase}>
          查看完整证据
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}

function EvidenceBrowser({
  caseStudy,
  selectedEvidenceId,
  setSelectedEvidenceId
}: {
  caseStudy: CaseStudy;
  selectedEvidenceId: string;
  setSelectedEvidenceId: (id: string) => void;
}) {
  const [filter, setFilter] = useState<"all" | EvidenceKind>("all");
  const visibleEvidence =
    filter === "all"
      ? caseStudy.evidence
      : caseStudy.evidence.filter((item) => item.type === filter);
  const selected =
    caseStudy.evidence.find((item) => item.id === selectedEvidenceId) ??
    visibleEvidence[0] ??
    caseStudy.evidence[0];

  useEffect(() => {
    if (!visibleEvidence.some((item) => item.id === selectedEvidenceId)) {
      setSelectedEvidenceId(visibleEvidence[0]?.id ?? caseStudy.evidence[0].id);
    }
  }, [
    caseStudy.evidence,
    caseStudy.id,
    selectedEvidenceId,
    setSelectedEvidenceId,
    visibleEvidence
  ]);

  return (
    <div className="evidence-browser" data-ui="">
      <div className="evidence-browser__list">
        <div className="filter-row" aria-label="证据类型筛选">
          {TYPE_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? "filter-chip is-active" : "filter-chip"}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="evidence-list">
          {visibleEvidence.map((item) => (
            <button
              key={item.id}
              type="button"
              className={
                selected.id === item.id
                  ? "evidence-row is-active"
                  : "evidence-row"
              }
              onClick={() => setSelectedEvidenceId(item.id)}
            >
              <span className={`evidence-row__icon evidence-row__icon--${item.type}`}>
                <EvidenceIcon type={item.type} />
              </span>
              <span className="evidence-row__copy">
                <span>
                  {EVIDENCE_LABELS[item.type]} · {STANCE_LABELS[item.stance]}
                </span>
                <strong>{item.title}</strong>
              </span>
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <EvidenceDetail evidence={selected} />
    </div>
  );
}

function EvidenceDetail({ evidence }: { evidence: Evidence }) {
  return (
    <article className="evidence-detail">
      <div className="evidence-detail__head">
        <span className={`evidence-badge evidence-badge--${evidence.type}`}>
          <EvidenceIcon type={evidence.type} />
          {EVIDENCE_LABELS[evidence.type]}
        </span>
        <span className={`stance stance--${evidence.stance}`}>
          {STANCE_LABELS[evidence.stance]}
        </span>
      </div>
      <h3>{evidence.title}</h3>
      <p className="evidence-detail__summary">{evidence.summary}</p>

      <dl className="evidence-meta">
        <div>
          <dt>来源</dt>
          <dd>{evidence.sourceTitle}</dd>
        </div>
        <div>
          <dt>渠道</dt>
          <dd>{evidence.sourceKind}</dd>
        </div>
        <div>
          <dt>时间</dt>
          <dd>{evidence.date}</dd>
        </div>
        <div>
          <dt>证据强度</dt>
          <dd className="strength-dots" aria-label={`${evidence.strength} 级证据`}>
            {[1, 2, 3].map((level) => (
              <span
                key={level}
                className={level <= evidence.strength ? "is-filled" : ""}
              />
            ))}
          </dd>
        </div>
      </dl>

      <a
        className="source-link"
        href={zhihuSearchUrl(evidence.sourceQuery)}
        target="_blank"
        rel="noreferrer"
      >
        打开来源检索
        <ExternalLink size={15} />
      </a>

      <div className="evidence-caveat">
        <Info size={17} aria-hidden="true" />
        <p>
          这里展示的是观点摘要，不是原文逐字引用。点击来源可回到知乎检索结果核对。
        </p>
      </div>
    </article>
  );
}

function CaseSwitcher({
  activeCaseId,
  onSelect
}: {
  activeCaseId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="case-strip" aria-label="演示案例">
      {CASE_STUDIES.map((item, index) => (
        <button
          key={item.id}
          type="button"
          className={item.id === activeCaseId ? "case-chip is-active" : "case-chip"}
          aria-pressed={item.id === activeCaseId}
          onClick={() => onSelect(item.id)}
        >
          <span>{String(index + 1).padStart(2, "0")}</span>
          {item.navLabel}
        </button>
      ))}
    </div>
  );
}

function ProcessMoment({
  activeCase,
  choices,
  score
}: {
  activeCase: CaseStudy;
  choices: number[];
  score: number;
}) {
  const outcome = outcomeForScore(activeCase, score);
  const distribution = (["fact", "experience", "value", "prediction"] as const).map(
    (type) => ({
      type,
      count: activeCase.evidence.filter((item) => item.type === type).length
    })
  );
  const maxCount = Math.max(...distribution.map((item) => item.count));

  return (
    <section
      className="section process-moment"
      id="evidence"
      style={{ "--h": 2 } as React.CSSProperties}
      data-moment="pinned-chapters"
      aria-labelledby="process-title"
    >
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <div className="section-heading">
            <span className="mono-label">EVIDENCE PROCESS</span>
            <h2 id="process-title">先别接受答案。先检查条件。</h2>
            <p>
              因问把一个结论拆成三个步骤：条件、证据和翻转点。每一步都能回到来源。
            </p>
          </div>

          <ol className="mo-pc__steps">
            <li className="mo-pc__step">
              <h3>01 · 拆出隐藏条件</h3>
              <p>同一个问题在不同城市、时间、目标和现金流下，本来就不该得到同一个答案。</p>
              <figure className="mo-pc__visual">
                <div className="process-visual">
                  <div className="condition-map">
                    {activeCase.axes.map((axis, index) => (
                      <span key={axis.id}>
                        <b>{String(index + 1).padStart(2, "0")}</b>
                        {choices[index] === 0 ? axis.leftLabel : axis.rightLabel}
                      </span>
                    ))}
                  </div>
                  <div className="condition-map__line" aria-hidden="true" />
                  <strong className="condition-map__result">
                    {activeCase.question}
                  </strong>
                </div>
              </figure>
            </li>
            <li className="mo-pc__step">
              <h3>02 · 分层检查证据</h3>
              <p>事实、经验、价值与预测被分开放置，高赞不再等同于高可信。</p>
              <figure className="mo-pc__visual">
                <div className="process-visual">
                  <div className="evidence-bars">
                    {distribution.map((item) => (
                      <div className="evidence-bar" key={item.type}>
                        <span className={`evidence-bar__icon evidence-bar__icon--${item.type}`}>
                          <EvidenceIcon type={item.type} />
                        </span>
                        <span>{EVIDENCE_LABELS[item.type]}</span>
                        <div className="evidence-bar__track">
                          <i
                            style={{
                              width: `${(item.count / maxCount) * 100}%`
                            }}
                          />
                        </div>
                        <b>{item.count}</b>
                      </div>
                    ))}
                  </div>
                </div>
              </figure>
            </li>
            <li className="mo-pc__step">
              <h3>03 · 找到结论翻转点</h3>
              <p>真正的洞察不是“答案是什么”，而是哪个前提一旦改变，答案就会往另一侧移动。</p>
              <figure className="mo-pc__visual">
                <div className="process-visual process-visual--flip">
                  <span className={`result-chip result-chip--${outcome.tone}`}>
                    {outcome.eyebrow}
                  </span>
                  <strong>{outcome.title}</strong>
                  <div className="flip-line">
                    <span>当前</span>
                    <i />
                    <span>翻转</span>
                  </div>
                  <p>{outcome.flip}</p>
                </div>
              </figure>
            </li>
          </ol>
        </div>
        <div className="mo-pc__visuals frame" aria-hidden="true" />
      </div>
    </section>
  );
}

function CaseCards({
  activeCaseId,
  onSelect
}: {
  activeCaseId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="case-grid" data-ui="">
      {CASE_STUDIES.map((item, index) => {
        const fallbackChoices = item.axes.map(() => 0);
        const score = scoreChoices(item, fallbackChoices);
        const outcome = outcomeForScore(item, score);
        return (
          <button
            key={item.id}
            type="button"
            className={item.id === activeCaseId ? "case-card is-active" : "case-card"}
            onClick={() => onSelect(item.id)}
          >
            <span className="case-card__visual" aria-hidden="true">
              <Network size={22} strokeWidth={1.7} />
              <i />
              <i />
              <i />
            </span>
            <span className="case-card__number">{String(index + 1).padStart(2, "0")}</span>
            <span className="case-card__domain">{item.domain}</span>
            <strong>{item.title}</strong>
            <p>{item.subtitle}</p>
            <span className="case-card__foot">
              <span>{item.axes.length} 个条件轴</span>
              <span>{outcome.eyebrow}</span>
              <ArrowRight size={16} />
            </span>
          </button>
        );
      })}
    </div>
  );
}

function MethodSection() {
  const methods: Array<{
    type: EvidenceKind;
    title: string;
    body: string;
    action: string;
  }> = [
    {
      type: "fact",
      title: "事实",
      body: "能被公开资料、数据或原文核验的陈述。它可以被引用，但不自动等于结论。",
      action: "看来源"
    },
    {
      type: "experience",
      title: "经验",
      body: "作者的亲身经历能提供细节，但样本、城市和阶段可能决定它能否迁移到你身上。",
      action: "看边界"
    },
    {
      type: "value",
      title: "价值",
      body: "稳定与自由、收入与时间、风险与机会，属于取舍而非单纯事实判断。",
      action: "看取舍"
    },
    {
      type: "prediction",
      title: "预测",
      body: "关于未来的判断需要单独标记。它可以提示方向，但不应该被显示成确定事实。",
      action: "看前提"
    }
  ];

  return (
    <div className="method-layout">
      <div className="method-copy">
        <span className="mono-label">EVIDENCE TAXONOMY</span>
        <h2>高赞不等于可信。</h2>
        <p>
          因问不把回答混成一段“标准答案”。它先判断证据的类型，再决定这条证据能支持什么。
        </p>
        <div className="method-note">
          <ShieldCheck size={20} aria-hidden="true" />
          <span>一致度是证据分布的可视化，不是事实概率。</span>
        </div>
      </div>
      <div className="method-grid" data-ui="">
        {methods.map((method) => (
          <article className={`method-card method-card--${method.type}`} key={method.type}>
            <span className={`method-card__icon method-card__icon--${method.type}`}>
              <EvidenceIcon type={method.type} size={20} />
            </span>
            <div>
              <h3>{method.title}</h3>
              <p>{method.body}</p>
              <span className="method-card__action">{method.action}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function YinwenApp() {
  const { activeCase, activeCaseId, setActiveCaseId } = useActiveCase();
  const [choicesByCase, setChoicesByCase] = useState<Record<string, number[]>>(
    Object.fromEntries(CASE_STUDIES.map((item) => [item.id, item.axes.map(() => 0)]))
  );
  const [selectedEvidenceByCase, setSelectedEvidenceByCase] = useState<
    Record<string, string>
  >(Object.fromEntries(CASE_STUDIES.map((item) => [item.id, item.evidence[0].id])));
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const choices = choicesByCase[activeCase.id] ?? activeCase.axes.map(() => 0);
  const score = scoreChoices(activeCase, choices);
  const outcome = outcomeForScore(activeCase, score);

  const selectedEvidenceId =
    selectedEvidenceByCase[activeCase.id] ?? activeCase.evidence[0].id;

  const activeEvidence = useMemo(() => {
    return (
      activeCase.evidence.find((item) => item.id === selectedEvidenceId) ??
      activeCase.evidence[0]
    );
  }, [activeCase.evidence, selectedEvidenceId]);

  const supportingCount = activeCase.evidence.filter(
    (item) => item.stance === "support"
  ).length;
  const challengeCount = activeCase.evidence.filter(
    (item) => item.stance === "challenge"
  ).length;
  const contextCount = activeCase.evidence.filter(
    (item) => item.stance === "context"
  ).length;

  useEffect(() => {
    const classes = ["mo-js", "m-enter"];
    classes.forEach((item) => document.documentElement.classList.add(item));
    const done = window.setTimeout(() => {
      document.documentElement.classList.add("m-enter-done");
      document.documentElement.classList.add("is-ready");
    }, 120);
    const safe = window.setTimeout(() => {
      document.documentElement.classList.add("mo-safe");
    }, 2500);
    return () => {
      window.clearTimeout(done);
      window.clearTimeout(safe);
    };
  }, []);

  const selectCase = (id: string) => {
    setActiveCaseId(id);
    setSelectedEvidenceByCase((current) => {
      const nextCase = CASE_STUDIES.find((item) => item.id === id) ?? CASE_STUDIES[0];
      return {
        ...current,
        [id]: current[id] ?? nextCase.evidence[0].id
      };
    });
    setMenuOpen(false);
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
      `当前条件：${activeCase.axes
        .map(
          (axis, index) =>
            `${axis.label}：${choices[index] === 0 ? axis.leftLabel : axis.rightLabel}`
        )
        .join("；")}`,
      "",
      `结论：${outcome.title}`,
      outcome.summary,
      "",
      `翻转条件：${outcome.flip}`,
      "",
      `证据：${activeEvidence.title}`,
      activeEvidence.summary,
      `来源：${zhihuSearchUrl(activeEvidence.sourceQuery)}`
    ].join("\n");

    await navigator.clipboard.writeText(summary);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const downloadResearchCard = () => {
    const content = [
      `# 因问研究卡：${activeCase.question}`,
      "",
      `> 生成时间：${new Date().toLocaleString("zh-CN")}`,
      `> 证据一致度：${outcome.confidence}%（演示计算，不代表事实概率）`,
      "",
      "## 当前条件",
      ...activeCase.axes.map(
        (axis, index) =>
          `- ${axis.label}：${choices[index] === 0 ? axis.leftLabel : axis.rightLabel}`
      ),
      "",
      "## 当前结论",
      `### ${outcome.title}`,
      outcome.summary,
      "",
      "## 结论翻转点",
      outcome.flip,
      "",
      "## 证据链",
      ...activeCase.evidence.map(
        (item) =>
          `- [${EVIDENCE_LABELS[item.type]} / ${STANCE_LABELS[item.stance]}] ${item.title}：${item.summary}\n  ${zhihuSearchUrl(item.sourceQuery)}`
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

  return (
    <>
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            跳到主要内容
          </a>
          <a className="nav__logo" href="#top" aria-label="因问首页">
            <span className="brand-mark" aria-hidden="true">
              <GitBranch size={17} strokeWidth={2} />
            </span>
            <span>因问</span>
            <small>YINWEN</small>
          </a>
          <nav className={menuOpen ? "nav__links is-open" : "nav__links"} aria-label="主导航">
            <a href="#evidence" onClick={() => setMenuOpen(false)}>
              证据链
            </a>
            <a href="#cases" onClick={() => setMenuOpen(false)}>
              案例
            </a>
            <a href="#method" onClick={() => setMenuOpen(false)}>
              方法
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              关于
            </a>
            <a className="nav__mobile-action" href="#evidence" onClick={() => setMenuOpen(false)}>
              开始研究案例
            </a>
          </nav>
          <div className="nav__actions">
            <span className="nav__event">知乎黑客松 S3</span>
            <a className="btn btn--primary" href="#evidence">
              开始研究案例
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <button
            className="nav__toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--collage" data-enter aria-labelledby="hero-title">
          <div className="wrap hero-copy hero-text grid hero__grid">
            <div className="hero-text hero__text span-5">
              <p className="hero-kicker">
                <span className="status-dot" />
                AI × 知识与探索
              </p>
              <h1 id="hero-title">条件知识探索器</h1>
              <p className="hero-lead">
                把知乎上的多元回答拆成条件、证据与分歧。调整一个前提，就能看见结论在哪一刻翻转。
              </p>
              <div className="hero-actions">
                <a className="btn btn--primary" href="#evidence">
                  开始研究案例
                  <ArrowRight size={16} />
                </a>
                <a className="btn btn--secondary" href="#method">
                  查看证据方法
                </a>
              </div>
              <dl className="hero-facts">
                <div>
                  <dt>案例</dt>
                  <dd>04</dd>
                </div>
                <div>
                  <dt>证据</dt>
                  <dd>32</dd>
                </div>
                <div>
                  <dt>证据类型</dt>
                  <dd>4</dd>
                </div>
              </dl>
            </div>

            <div className="hero-art hero__art span-6 start-7">
              <HeroWorkbench
                activeCase={activeCase}
                choices={choices}
                onChoice={setChoice}
                score={score}
                onOpenCase={() => {
                  document.querySelector("#evidence")?.scrollIntoView({ behavior: "smooth" });
                }}
              />
            </div>
          </div>
        </section>

        <ProcessMoment activeCase={activeCase} choices={choices} score={score} />

        <section className="section evidence-section" id="evidence-browser">
          <div className="wrap">
            <div className="section-heading section-heading--split">
              <div>
                <span className="mono-label">SOURCE TRACE</span>
                <h2>每条结论都要留下证据入口。</h2>
              </div>
              <p>
                当前案例：{activeCase.question}
                <br />
                支持 {supportingCount} · 反驳 {challengeCount} · 补充条件 {contextCount}
              </p>
            </div>
            <EvidenceBrowser
              caseStudy={activeCase}
              selectedEvidenceId={selectedEvidenceId}
              setSelectedEvidenceId={selectEvidence}
            />
          </div>
        </section>

        <section className="section cases-section" id="cases">
          <div className="wrap">
            <div className="section-heading section-heading--inline">
              <div>
                <span className="mono-label">DEMO CASES</span>
                <h2>四个问题，四条条件树。</h2>
              </div>
              <CaseSwitcher activeCaseId={activeCaseId} onSelect={selectCase} />
            </div>
            <CaseCards activeCaseId={activeCaseId} onSelect={selectCase} />
          </div>
        </section>

        <section className="section method-section" id="method">
          <div className="wrap">
            <MethodSection />
          </div>
        </section>
      </main>

      <footer className="footer closing" id="about">
        <div className="wrap">
          <div className="closing__cta">
            <div>
              <span className="mono-label">START WITH A CONDITION</span>
              <h2>把“答案是什么”换成“在什么条件下成立”。</h2>
              <p>
                这是知乎黑客松 S3 第一赛道的静态产品原型。公共 Demo 使用预计算证据，不在浏览器中暴露模型密钥。
              </p>
            </div>
            <div className="closing__actions">
              <button className="btn btn--primary" type="button" onClick={copySummary}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "研究摘要已复制" : "复制当前结论"}
              </button>
              <button className="btn btn--secondary" type="button" onClick={downloadResearchCard}>
                <Download size={16} />
                导出研究卡
              </button>
            </div>
          </div>

          <div className="closing__meta">
            <div className="closing__links">
              <div className="footer-brand">
                <a className="nav__logo" href="#top">
                  <span className="brand-mark" aria-hidden="true">
                    <GitBranch size={17} strokeWidth={2} />
                  </span>
                  <span>因问</span>
                  <small>YINWEN</small>
                </a>
                <p>把知识社区里的多元观点，变成可以检查而不是只能相信的答案。</p>
              </div>
              <div className="footer-col">
                <h3>产品</h3>
                <a href="#evidence">证据流程</a>
                <a href="#cases">案例库</a>
                <a href="#method">证据分层</a>
              </div>
              <div className="footer-col">
                <h3>来源</h3>
                <a
                  href={zhihuSearchUrl(activeCase.question)}
                  target="_blank"
                  rel="noreferrer"
                >
                  知乎检索
                  <ExternalLink size={13} />
                </a>
                <a
                  href="https://developer.zhihu.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  开放平台
                  <ExternalLink size={13} />
                </a>
              </div>
              <div className="footer-col">
                <h3>项目</h3>
                <a href="https://github.com/avocado0711" target="_blank" rel="noreferrer">
                  GitHub
                  <ExternalLink size={13} />
                </a>
                <span>知乎黑客松 S3</span>
                <span>AI × 知识与探索</span>
              </div>
            </div>

            <div className="footer-legal">
              <span>© 2026 因问</span>
              <span>静态 Demo · 证据索引截至 {activeCase.updatedAt}</span>
              <span>一致度是证据可视化，不代表事实概率</span>
            </div>
          </div>
        </div>
      </footer>

      <Script
        type="module"
        src="runtime-moments/moments.js"
        strategy="afterInteractive"
        suppressHydrationWarning
      />
    </>
  );
}
