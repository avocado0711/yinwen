from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph, Table, TableStyle


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "deliverables" / "唐梓翔-AI应用与全栈开发-简历.pdf"

PAGE_W, PAGE_H = A4
M = 42
CW = PAGE_W - M * 2

INK = HexColor("#171A1C")
MUTED = HexColor("#56606A")
ACCENT = HexColor("#0F5257")
ACCENT_LIGHT = HexColor("#DDECEB")
LINE = HexColor("#D5DEE3")
PAPER = HexColor("#FFFFFF")
BG = HexColor("#F2F7F8")


def register_fonts():
    pdfmetrics.registerFont(TTFont("Deng", r"C:\Windows\Fonts\Deng.ttf"))
    pdfmetrics.registerFont(TTFont("DengBold", r"C:\Windows\Fonts\Dengb.ttf"))
    pdfmetrics.registerFont(TTFont("DengLight", r"C:\Windows\Fonts\Dengl.ttf"))


def style(font="Deng", size=9.1, leading=13.5, color=INK, left=0, before=0):
    return ParagraphStyle(
        f"s-{font}-{size}-{leading}-{left}-{before}",
        fontName=font,
        fontSize=size,
        leading=leading,
        textColor=color,
        wordWrap="CJK",
        leftIndent=left,
        firstLineIndent=0,
        spaceBefore=before,
        spaceAfter=0,
    )


def draw_para(c, text, x, top, width, s):
    p = Paragraph(text, s)
    _, h = p.wrap(width, PAGE_H)
    p.drawOn(c, x, top - h)
    return h


def bullet(c, text, x, top, width, size=8.65, leading=13.2):
    p = Paragraph(
        text,
        ParagraphStyle(
            "bullet",
            fontName="Deng",
            fontSize=size,
            leading=leading,
            textColor=INK,
            wordWrap="CJK",
            leftIndent=10,
            firstLineIndent=-10,
        ),
    )
    _, h = p.wrap(width, PAGE_H)
    p.drawOn(c, x, top - h)
    return h


def section_title(c, title, y, width=CW):
    c.setFillColor(ACCENT)
    c.setFont("DengBold", 8)
    c.drawString(M, y, title.upper())
    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    c.line(M, y - 6, M + width, y - 6)
    return y - 18


def page_base(c, page):
    c.setFillColor(PAPER)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    c.setFillColor(ACCENT)
    c.rect(0, PAGE_H - 8, PAGE_W, 8, fill=1, stroke=0)
    c.setFont("Deng", 7)
    c.setFillColor(MUTED)
    c.drawString(M, 22, "唐梓翔 · AI 应用开发 / AI 全栈开发")
    c.drawRightString(PAGE_W - M, 22, f"{page} / 2")


def project_header(c, title, meta, role, y):
    c.setFillColor(INK)
    c.setFont("DengBold", 12.8)
    c.drawString(M, y, title)
    c.setFont("Deng", 7.7)
    c.setFillColor(MUTED)
    c.drawRightString(PAGE_W - M, y, meta)
    c.setFont("DengBold", 8)
    c.setFillColor(ACCENT)
    c.drawString(M, y - 13, role)
    return y - 22


def draw_page_one(c):
    page_base(c, 1)

    c.setFillColor(INK)
    c.setFont("DengBold", 25)
    c.drawString(M, PAGE_H - 58, "唐梓翔")
    c.setFillColor(ACCENT)
    c.setFont("DengBold", 12)
    c.drawString(M, PAGE_H - 78, "AI 应用开发 / AI 全栈开发")

    c.setFillColor(MUTED)
    c.setFont("Deng", 8.3)
    c.drawRightString(
        PAGE_W - M,
        PAGE_H - 55,
        "19832115161  ·  2657288721@qq.com",
    )
    c.drawRightString(
        PAGE_W - M,
        PAGE_H - 69,
        "河北石家庄  ·  github.com/avocado0711",
    )
    c.drawRightString(
        PAGE_W - M,
        PAGE_H - 83,
        "预计 2027.06 毕业  ·  接受出差",
    )

    profile_y = PAGE_H - 103
    c.setFillColor(BG)
    c.roundRect(M, profile_y - 50, CW, 54, 8, fill=1, stroke=0)
    draw_para(
        c,
        "应用物理学本科，专注 LLM 应用、RAG 与 Agent 工程。能独立完成从需求拆解、Agent 编排、"
        "检索评测到前端交互与静态部署的完整项目。强调可追溯证据、确定性约束、自动化测试和可演示交付。",
        M + 14,
        profile_y - 7,
        CW - 28,
        style(size=9.2, leading=14.2, color=INK),
    )

    y = section_title(c, "教育背景", profile_y - 70)
    c.setFillColor(INK)
    c.setFont("DengBold", 10)
    c.drawString(M, y, "河北科技大学")
    c.setFont("Deng", 8.5)
    c.drawRightString(PAGE_W - M, y, "2023.09 - 2027.06")
    c.setFillColor(MUTED)
    c.setFont("Deng", 8.3)
    c.drawString(M, y - 13, "应用物理学 / 本科")
    c.drawRightString(PAGE_W - M, y - 13, "CET-4 / CET-6")

    y = section_title(c, "项目经历", y - 38)

    y = project_header(
        c,
        "因问｜知乎观点条件知识探索器",
        "2026.11 - 至今",
        "知乎黑客松 S3 · AI × 知识与探索赛道 · 独立开发",
        y,
    )
    bullets = [
        "<b>产品定义：</b>把“问题→答案”重构为“问题→隐藏条件→证据分层→结论翻转点”，让用户看到答案在哪些前提下成立。",
        "<b>全栈实现：</b>使用 Next.js 16、React 19、TypeScript 与 Lucide 完成交互工作台，支持 4 个案例、3 条条件轴和 12 种结果分支；实现证据筛选、来源跳转、摘要复制与 Markdown 研究卡导出。",
        "<b>证据设计：</b>将 32 条观点摘要划分为事实、经验、价值与预测四类，分别标注支持、反驳和补充条件，避免将高赞回答直接等同于可信事实。",
        "<b>交付与验证：</b>通过静态导出与 GitHub Actions 部署到 GitHub Pages，不在浏览器暴露模型密钥；使用 Playwright 验证条件切换、筛选、复制、下载和移动端菜单，浏览器控制台 0 错误。",
    ]
    for text in bullets:
        h = bullet(c, f"• {text}", M, y, CW, 8.55, 13.2)
        y -= h + 4

    y = project_header(
        c,
        "才证｜招聘决策台",
        "2026.11 - 至今",
        "BoHack 天津黑客松 TTC 企业赛道一等奖 · 个人独立全栈开发",
        y - 8,
    )
    bullets = [
        "<b>Agent 架构：</b>设计评价卡、简历结构化、岗位匹配、证据审计、候选人摘要和对话摘要 6 个职责独立的 Agent，统一 JSON 契约并加入逐字原文核验。",
        "<b>RAG 与评测：</b>基于 BGE-M3 训练领域 LoRA 向量，采用 BM25 + LoRA 向量 + RRF + Reranker；在 8 个场景和 32 位候选人中，Top-1 准确率 87.5%，Pairwise 排序准确率 97.9%，证据可定位率 100%。",
        "<b>工程实现：</b>支持 PDF/DOCX/OCR 等 6 种格式解析与 100 份批量导入；LLM adapter 支持 75 秒超时、3 次重试、强制 JSON 和失败降级，交付 37 项自动化测试。",
    ]
    for text in bullets:
        h = bullet(c, f"• {text}", M, y, CW, 8.55, 13.2)
        y -= h + 4

    y = project_header(
        c,
        "海上衣笺｜海派定制服饰 AI 需求解构与可视化 Agent",
        "2026.11 - 至今",
        "DobeAI 全球创客大会 FDE 赛道作品 · 独立开发 / AI 全栈",
        y - 8,
    )
    bullets = [
        "<b>业务流程：</b>将客户口语访谈转化为可确认、可匹配、可交接的结构化方案，覆盖高端私定与团体职业服。",
        "<b>核心实现：</b>React 19、TypeScript、Next.js Route Handlers、Zod 与 DeepSeek API 完成对话、图像生成和交接 API；模型异常时回退本地规则与静态资产。",
        "<b>交互与测试：</b>实现六阶段工作台、响应式布局和危险操作确认；通过 Playwright 交付 32 项端到端与 27 项专项断言，覆盖 320-1440px。",
    ]
    for text in bullets:
        h = bullet(c, f"• {text}", M, y, CW, 8.55, 13.2)
        y -= h + 4


def draw_page_two(c):
    page_base(c, 2)

    y = PAGE_H - 52
    y = section_title(c, "代表性数据", y)
    metrics = [
        ("6", "职责独立的 Agent", "统一 JSON 契约与原文核验"),
        ("87.5%", "Top-1 准确率", "8 个场景、32 位候选人"),
        ("100%", "证据可定位率", "72 / 72 条证据可回溯"),
        ("32 / 27", "E2E / 专项断言", "覆盖 320-1440px"),
    ]
    card_w = (CW - 18) / 4
    for idx, (value, label, note) in enumerate(metrics):
        x = M + idx * (card_w + 6)
        c.setFillColor(BG)
        c.roundRect(x, y - 67, card_w, 67, 7, fill=1, stroke=0)
        c.setFillColor(ACCENT)
        c.setFont("DengBold", 17)
        c.drawString(x + 10, y - 29, value)
        c.setFillColor(INK)
        c.setFont("DengBold", 7.2)
        c.drawString(x + 10, y - 43, label)
        c.setFillColor(MUTED)
        c.setFont("Deng", 6.7)
        c.drawString(x + 10, y - 55, note)
    y -= 83

    y = section_title(c, "核心能力", y - 14)
    skill_rows = [
        (
            "LLM 应用",
            "LLM API、结构化 JSON、Prompt、Agent 编排、工具调用、故障降级、离线评测",
        ),
        (
            "RAG 与检索",
            "BM25、BGE/BGE-M3、向量召回、RRF、Reranker、LoRA/PEFT、Recall@K、MRR",
        ),
        (
            "全栈开发",
            "TypeScript、React 19、Next.js 16、Node.js、Python、FastAPI、Zod",
        ),
        (
            "工程与验证",
            "Playwright、TypeScript 类型检查、ESLint、Git、GitHub Actions、静态部署",
        ),
        (
            "产品与数据",
            "需求建模、证据链、人机边界、验收标准、Pandas/NumPy、统计与误差分析",
        ),
    ]
    table_data = []
    for label, body in skill_rows:
        table_data.append(
            [
                Paragraph(label, style("DengBold", 8.1, 11.5, ACCENT)),
                Paragraph(body, style("Deng", 8.35, 12.4, INK)),
            ]
        )
    table = Table(table_data, colWidths=[72, CW - 72], hAlign="LEFT")
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("LINEBELOW", (0, 0), (-1, -2), 0.5, LINE),
            ]
        )
    )
    _, table_h = table.wrap(CW, PAGE_H)
    table.drawOn(c, M, y - table_h)
    y -= table_h + 18

    y = section_title(c, "工作方法", y)
    methods = [
        ("证据先行", "先把主张拆回来源，再让模型组织结论。"),
        ("确定性约束", "业务规则由代码执行，模型负责抽取与匹配。"),
        ("可量化评测", "用 Recall、Pairwise、准确率和延迟验证效果。"),
    ]
    method_w = (CW - 12) / 3
    for idx, (title, body) in enumerate(methods):
        x = M + idx * (method_w + 6)
        c.setFillColor(ACCENT if idx == 0 else BG)
        c.roundRect(x, y - 61, method_w, 61, 7, fill=1, stroke=0)
        c.setFillColor(PAPER if idx == 0 else INK)
        c.setFont("DengBold", 8.7)
        c.drawString(x + 10, y - 21, title)
        draw_para(
            c,
            body,
            x + 10,
            y - 31,
            method_w - 20,
            style(size=7.3, leading=11.5, color=PAPER if idx == 0 else MUTED),
        )
    y -= 78

    y = section_title(c, "获奖与在校经历", y)
    awards = [
        ("2026.11", "天津 BoHack 黑客松 TTC 企业赛道一等奖", "个人全栈独立开发"),
        ("2025.02", "大学物理实验竞赛校级三等奖", "实验设计与数据分析"),
        ("2023.09-2024.09", "大学生创新创业大赛三等奖", "项目方向与内容设计"),
        ("2023.09-2025", "校级三等奖学金、“双优”学业先锋", "连续四年体测 90+"),
    ]
    for date, title, note in awards:
        c.setFillColor(MUTED)
        c.setFont("Deng", 7.8)
        c.drawString(M, y, date)
        c.setFillColor(INK)
        c.setFont("DengBold", 8.6)
        c.drawString(M + 82, y, title)
        c.setFillColor(MUTED)
        c.setFont("Deng", 7.9)
        c.drawRightString(PAGE_W - M, y, note)
        y -= 16

    y -= 4
    c.setFillColor(ACCENT)
    c.roundRect(M, y - 53, CW, 54, 8, fill=1, stroke=0)
    draw_para(
        c,
        "<b>求职方向：</b>AI 应用开发、AI 全栈、LLM / RAG / Agent 工程、AI 产品研发。"
        "可尽快到岗实习，能够承担从原型验证到可运行 Demo 的端到端交付。",
        M + 14,
        y - 9,
        CW - 28,
        style(size=8.8, leading=13.4, color=PAPER),
    )


def build():
    register_fonts()
    OUT.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUT), pagesize=A4)
    c.setTitle("唐梓翔 - AI应用与全栈开发简历")
    c.setAuthor("唐梓翔")
    c.setSubject("AI应用开发 / AI全栈开发 / RAG / Agent")
    draw_page_one(c)
    c.showPage()
    draw_page_two(c)
    c.showPage()
    c.save()
    print(OUT)


if __name__ == "__main__":
    build()
