from pathlib import Path

from reportlab.lib.colors import HexColor, Color
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "deliverables" / "因问-产品说明计划书.pdf"
SCREEN_HERO = ROOT / "shots" / "tiles" / "desktop-sec-01-a.jpg"
SCREEN_EVIDENCE = ROOT / "shots" / "tiles" / "desktop-sec-03-a.jpg"
SCREEN_CASES = ROOT / "shots" / "tiles" / "desktop-sec-04-a.jpg"
SCREEN_MOBILE = ROOT / "shots" / "tiles" / "mobile-sec-01-a.jpg"

PAGE_W, PAGE_H = A4
M = 46
CONTENT_W = PAGE_W - M * 2

BG = HexColor("#C3D7E5")
BG_SOFT = HexColor("#E8F1F5")
PAPER = HexColor("#F5F9FA")
INK = HexColor("#141414")
MUTED = HexColor("#4A5068")
ACCENT = HexColor("#0F5257")
LINE = HexColor("#C8D8E0")


def register_fonts():
    pdfmetrics.registerFont(TTFont("Deng", r"C:\Windows\Fonts\Deng.ttf"))
    pdfmetrics.registerFont(TTFont("DengBold", r"C:\Windows\Fonts\Dengb.ttf"))


def paragraph(text, width, size=10.5, leading=16, color=INK, font="Deng", space=None):
    style = ParagraphStyle(
        "local",
        fontName=font,
        fontSize=size,
        leading=leading,
        textColor=color,
        wordWrap="CJK",
        spaceAfter=space or 0,
    )
    obj = Paragraph(text, style)
    w, h = obj.wrap(width, PAGE_H)
    return obj, w, h


def draw_text(c, text, x, top, width, size=10.5, leading=16, color=INK, font="Deng"):
    obj, _, height = paragraph(text, width, size, leading, color, font)
    obj.drawOn(c, x, top - height)
    return height


def draw_image_cover(c, path, x, y, width, height, focus_y=0.0):
    img = ImageReader(str(path))
    iw, ih = img.getSize()
    scale = max(width / iw, height / ih)
    dw, dh = iw * scale, ih * scale
    dx = x + (width - dw) / 2
    dy = y + (height - dh) * focus_y
    c.saveState()
    path_obj = c.beginPath()
    path_obj.rect(x, y, width, height)
    c.clipPath(path_obj, stroke=0, fill=0)
    c.drawImage(img, dx, dy, width=dw, height=dh, mask="auto")
    c.restoreState()


def draw_label(c, text, x, y):
    c.setFont("DengBold", 7.5)
    c.setFillColor(ACCENT)
    c.drawString(x, y, text.upper())


def page_base(c, index, section, dark=False):
    c.setFillColor(INK if dark else PAPER)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    if dark:
        c.setFillColor(HexColor("#1B1D20"))
        c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)

    c.setStrokeColor(Color(1, 1, 1, alpha=0.08) if dark else LINE)
    c.setLineWidth(0.6)
    c.line(M, PAGE_H - 32, PAGE_W - M, PAGE_H - 32)
    c.line(M, 30, PAGE_W - M, 30)

    c.setFont("DengBold", 8)
    c.setFillColor(HexColor("#AEBBC6") if dark else ACCENT)
    c.drawString(M, PAGE_H - 24, "因问 / YINWEN")
    c.drawRightString(PAGE_W - M, PAGE_H - 24, section)

    c.setFont("Deng", 7.5)
    c.setFillColor(HexColor("#808B94") if dark else MUTED)
    c.drawString(M, 18, "知乎黑客松 S3 · 湾区共创季 · AI × 知识与探索")
    c.drawRightString(PAGE_W - M, 18, f"{index:02d}")


def draw_cover(c):
    c.setFillColor(BG)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    c.setFillColor(PAPER)
    c.roundRect(M, M, CONTENT_W, PAGE_H - M * 2, 18, fill=1, stroke=0)

    draw_label(c, "ZHIHU HACKATHON S3 / AI × KNOWLEDGE", M + 30, PAGE_H - 86)
    c.setFont("DengBold", 31)
    c.setFillColor(INK)
    c.drawString(M + 30, PAGE_H - 136, "因问")
    c.setFont("DengBold", 18)
    c.drawString(M + 30, PAGE_H - 167, "条件知识探索器")
    draw_text(
        c,
        "不急着给一个标准答案。先展示条件、证据和结论的翻转点，让读者知道一个判断究竟在什么前提下成立。",
        M + 30,
        PAGE_H - 194,
        CONTENT_W - 60,
        12,
        20,
        MUTED,
    )

    c.setFillColor(ACCENT)
    c.roundRect(M + 30, PAGE_H - 285, 150, 34, 17, fill=1, stroke=0)
    c.setFillColor(PAPER)
    c.setFont("DengBold", 9)
    c.drawCentredString(M + 105, PAGE_H - 273, "把答案变成条件树")

    if SCREEN_HERO.exists():
        img = ImageReader(str(SCREEN_HERO))
        iw, ih = img.getSize()
        frame_w = CONTENT_W - 60
        frame_h = frame_w * ih / iw
        y = 142
        c.setFillColor(HexColor("#FFFFFF"))
        c.roundRect(M + 30, y, frame_w, frame_h, 13, fill=1, stroke=0)
        c.drawImage(
            img,
            M + 30,
            y,
            width=frame_w,
            height=frame_h,
            preserveAspectRatio=True,
            mask="auto",
        )

    c.setFont("Deng", 9)
    c.setFillColor(MUTED)
    c.drawString(M + 30, 95, "参赛：唐梓翔")
    c.drawRightString(PAGE_W - M - 30, 95, "2026.12")


def draw_problem(c):
    page_base(c, 2, "01 / 问题")
    draw_label(c, "WHY NOW", M, PAGE_H - 82)
    draw_text(
        c,
        "知识产品缺的不是更多答案，<br/>而是判断答案何时成立。",
        M,
        PAGE_H - 108,
        CONTENT_W,
        24,
        31,
        INK,
        "DengBold",
    )

    cards = [
        (
            "观点被压平",
            "高赞回答常常混合事实、个人经验与价值判断。直接总结会抹掉分歧成立的前提。",
        ),
        (
            "答案缺上下文",
            "“买房还是租房”“去一线还是回二线”都没有无条件解，真正重要的是时间、现金流和目标。",
        ),
        (
            "来源难核对",
            "普通 AI 问答给出流畅结论，却很少把主张拆回原文、时间和作者立场。",
        ),
    ]
    y = PAGE_H - 290
    card_w = (CONTENT_W - 20) / 2
    for idx, (title, body) in enumerate(cards):
        x = M + (idx % 2) * (card_w + 20)
        yy = y - (idx // 2) * 122
        c.setFillColor(BG_SOFT)
        c.roundRect(x, yy - 92, card_w, 98, 11, fill=1, stroke=0)
        c.setFillColor(ACCENT)
        c.circle(x + 18, yy - 19, 10, fill=1, stroke=0)
        c.setFillColor(PAPER)
        c.setFont("DengBold", 8)
        c.drawCentredString(x + 18, yy - 22, str(idx + 1))
        c.setFillColor(INK)
        c.setFont("DengBold", 13)
        c.drawString(x + 38, yy - 23, title)
        draw_text(c, body, x + 18, yy - 38, card_w - 36, 9.5, 15, MUTED)

    c.setFillColor(ACCENT)
    c.roundRect(M, 96, CONTENT_W, 78, 12, fill=1, stroke=0)
    c.setFillColor(PAPER)
    c.setFont("DengBold", 16)
    c.drawString(M + 22, 145, "核心问题")
    draw_text(
        c,
        "如何让知识社区里的多元观点，被组织成可检查、可比较、可随条件变化的认知结构？",
        M + 110,
        158,
        CONTENT_W - 132,
        11,
        17,
        PAPER,
        "Deng",
    )


def draw_concept(c):
    page_base(c, 3, "02 / 产品")
    draw_label(c, "PRODUCT CONCEPT", M, PAGE_H - 82)
    draw_text(
        c,
        "把“一个问题”变成“四步认知路径”。",
        M,
        PAGE_H - 105,
        CONTENT_W,
        22,
        28,
        INK,
        "DengBold",
    )

    steps = [
        ("01", "选择争议问题", "从知乎搜索与热榜进入真实讨论。"),
        ("02", "拆出条件轴", "识别时间、现金流、职业阶段等隐藏前提。"),
        ("03", "分层检查证据", "区分事实、经验、价值判断和预测。"),
        ("04", "找到翻转点", "解释哪个条件改变后，结论会走到另一侧。"),
    ]
    x = M
    y = PAGE_H - 185
    box_w = (CONTENT_W - 24) / 4
    for idx, (num, title, body) in enumerate(steps):
        xx = x + idx * (box_w + 8)
        c.setFillColor(PAPER if idx < 3 else INK)
        c.roundRect(xx, y - 120, box_w, 120, 10, fill=1, stroke=0)
        c.setFillColor(ACCENT if idx < 3 else BG)
        c.setFont("DengBold", 9)
        c.drawString(xx + 12, y - 27, num)
        c.setFillColor(INK if idx < 3 else PAPER)
        c.setFont("DengBold", 11)
        c.drawString(xx + 12, y - 58, title)
        draw_text(
            c,
            body,
            xx + 12,
            y - 70,
            box_w - 24,
            8.4,
            13,
            MUTED if idx < 3 else HexColor("#AEBBC6"),
        )
        if idx < 3:
            c.setFillColor(ACCENT)
            c.circle(xx + box_w - 14, y - 20, 3, fill=1, stroke=0)

    if SCREEN_HERO.exists():
        draw_image_cover(c, SCREEN_HERO, M, 132, CONTENT_W, 205, focus_y=0.0)

    c.setFillColor(BG_SOFT)
    c.roundRect(M, 88, CONTENT_W, 44, 9, fill=1, stroke=0)
    draw_text(
        c,
        "产品对象不是一段聊天，而是一张可分享的研究卡：条件、结论、证据和翻转点同时可见。",
        M + 18,
        111,
        CONTENT_W - 36,
        10,
        15,
        MUTED,
    )


def draw_innovation(c):
    page_base(c, 4, "03 / 创新")
    draw_label(c, "THREE DIFFERENCES", M, PAGE_H - 82)
    draw_text(
        c,
        "不是“更会总结”，而是改变知识的呈现单位。",
        M,
        PAGE_H - 106,
        CONTENT_W,
        22,
        28,
        INK,
        "DengBold",
    )

    items = [
        ("条件知识树", "普通问答是问题到答案；因问先显示隐藏条件，再显示每个分支对应的证据。"),
        ("结论翻转点", "不仅给出置信度，还指出哪个变量最敏感，以及它改变后答案为何会翻转。"),
        ("证据分层", "事实、经验、价值判断和预测被分开放置，高赞不再自动等于可信。"),
    ]
    start_y = PAGE_H - 174
    for idx, (title, body) in enumerate(items):
        y = start_y - idx * 112
        c.setFillColor(PAPER if idx != 1 else BG_SOFT)
        c.roundRect(M, y - 96, CONTENT_W, 96, 12, fill=1, stroke=0)
        c.setFillColor(ACCENT if idx != 2 else INK)
        c.roundRect(M + 18, y - 76, 38, 56, 8, fill=1, stroke=0)
        c.setFillColor(PAPER)
        c.setFont("DengBold", 16)
        c.drawCentredString(M + 37, y - 52, str(idx + 1))
        c.setFillColor(INK)
        c.setFont("DengBold", 15)
        c.drawString(M + 76, y - 34, title)
        draw_text(c, body, M + 76, y - 50, CONTENT_W - 100, 10.5, 17, MUTED)

    if SCREEN_EVIDENCE.exists():
        draw_image_cover(c, SCREEN_EVIDENCE, M, 70, CONTENT_W, 150, focus_y=0.02)


def draw_experience(c):
    page_base(c, 5, "04 / 体验")
    draw_label(c, "INTERACTION", M, PAGE_H - 82)
    draw_text(
        c,
        "用户不是在“问 AI”，而是在操作自己的判断条件。",
        M,
        PAGE_H - 106,
        CONTENT_W,
        22,
        28,
        INK,
        "DengBold",
    )

    if SCREEN_CASES.exists():
        draw_image_cover(c, SCREEN_CASES, M, 470, CONTENT_W, 140, focus_y=0.0)

    c.setFillColor(BG_SOFT)
    c.roundRect(M, 276, CONTENT_W, 160, 12, fill=1, stroke=0)
    c.setFillColor(INK)
    c.setFont("DengBold", 13)
    c.drawString(M + 20, 406, "一次完整体验")
    steps = [
        "切换案例：AI 与程序员、买房与租房、一线与二线、读研与工作。",
        "调整条件：工作内容、观察周期、首付安全垫、职业阶段。",
        "检查证据：筛选事实、经验、价值和预测，跳回知乎检索。",
        "导出结果：复制摘要，或下载可复用的 Markdown 研究卡。",
    ]
    for idx, text in enumerate(steps):
        y = 378 - idx * 24
        c.setFillColor(ACCENT)
        c.circle(M + 24, y + 3, 3, fill=1, stroke=0)
        draw_text(c, text, M + 38, y + 10, CONTENT_W - 58, 9.8, 16, MUTED)

    if SCREEN_MOBILE.exists():
        phone_w = 92
        phone_h = 184
        c.setFillColor(PAPER)
        c.roundRect(M, 44, phone_w + 18, phone_h + 18, 12, fill=1, stroke=0)
        draw_image_cover(c, SCREEN_MOBILE, M + 9, 53, phone_w, phone_h, focus_y=0.0)

    c.setFillColor(INK)
    c.setFont("DengBold", 15)
    c.drawString(M + 138, 184, "移动端同样完成完整操作")
    draw_text(
        c,
        "首屏保留当前结论，案例、条件和证据在后续区块展开。所有控件不小于 44px，支持键盘和 reduced-motion。",
        M + 138,
        167,
        CONTENT_W - 138,
        10.2,
        17,
        MUTED,
    )


def draw_tech(c):
    page_base(c, 6, "05 / 技术")
    draw_label(c, "IMPLEMENTATION", M, PAGE_H - 82)
    draw_text(
        c,
        "公共 Demo 纯静态，完整能力保留在可替换的数据管线中。",
        M,
        PAGE_H - 106,
        CONTENT_W,
        22,
        28,
        INK,
        "DengBold",
    )

    boxes = [
        ("知乎开放能力", ["站内搜索", "热榜", "全网搜索", "直答 Agent"]),
        ("离线生成", ["DeepSeek 结构化抽取", "主张与证据拆分", "人工复核", "JSON 固化"]),
        ("静态体验", ["Next.js 静态导出", "条件计算", "证据筛选", "Markdown 导出"]),
    ]
    y = PAGE_H - 350
    box_w = (CONTENT_W - 30) / 3
    for idx, (title, items) in enumerate(boxes):
        x = M + idx * (box_w + 15)
        c.setFillColor(BG_SOFT if idx != 1 else ACCENT)
        c.roundRect(x, y, box_w, 150, 11, fill=1, stroke=0)
        c.setFillColor(INK if idx != 1 else PAPER)
        c.setFont("DengBold", 12)
        c.drawString(x + 16, y + 121, title)
        for j, item in enumerate(items):
            c.setFillColor(PAPER if idx == 1 else Color(1, 1, 1, alpha=0.72))
            c.circle(x + 20, y + 92 - j * 25, 2.5, fill=1, stroke=0)
            c.setFillColor(MUTED if idx != 1 else HexColor("#DCEBEF"))
            c.setFont("Deng", 8.8)
            c.drawString(x + 30, y + 88 - j * 25, item)
        if idx < 2:
            c.setStrokeColor(ACCENT)
            c.setLineWidth(1.2)
            c.line(x + box_w + 2, y + 75, x + box_w + 13, y + 75)
            c.line(x + box_w + 9, y + 79, x + box_w + 13, y + 75)
            c.line(x + box_w + 9, y + 71, x + box_w + 13, y + 75)

    table_y = 310
    c.setFillColor(PAPER)
    c.roundRect(M, table_y, CONTENT_W, 170, 12, fill=1, stroke=0)
    c.setFillColor(INK)
    c.setFont("DengBold", 12)
    c.drawString(M + 18, table_y + 145, "实现边界与取舍")
    rows = [
        ("密钥安全", "公共静态版不调用模型；DeepSeek 仅用于离线生成，Key 不进入浏览器或 Git。"),
        ("证据可核验", "当前展示观点摘要，来源按钮回到知乎检索；正式版保存原文片段、作者与时间。"),
        ("可复现", "4 个案例、32 条证据、12 种结果分支由确定性数据驱动，模型失败也能演示。"),
    ]
    for idx, (label, body) in enumerate(rows):
        yy = table_y + 112 - idx * 42
        c.setFillColor(ACCENT)
        c.setFont("DengBold", 9)
        c.drawString(M + 18, yy, label)
        draw_text(c, body, M + 88, yy + 11, CONTENT_W - 108, 8.9, 14, MUTED)

    c.setFillColor(INK)
    c.roundRect(M, 118, CONTENT_W, 116, 12, fill=1, stroke=0)
    c.setFillColor(PAPER)
    c.setFont("DengBold", 13)
    c.drawString(M + 20, 200, "GitHub Pages")
    c.setFillColor(BG)
    c.setFont("Deng", 10)
    c.drawString(M + 20, 177, "pnpm lint → pnpm validate → pnpm build → deploy out/")
    c.setFillColor(HexColor("#8FA2AD"))
    c.setFont("Deng", 8.8)
    c.drawString(M + 20, 151, "Demo 实测：0 个控制台错误；条件切换、筛选、复制、导出和移动端菜单均通过。")


def draw_ecosystem(c):
    page_base(c, 7, "06 / 生态价值")
    draw_label(c, "WHY ZHIHU", M, PAGE_H - 82)
    draw_text(
        c,
        "知乎最适合承载“多元观点如何被理解”的产品。",
        M,
        PAGE_H - 106,
        CONTENT_W,
        22,
        28,
        INK,
        "DengBold",
    )

    left_w = 310
    c.setFillColor(BG_SOFT)
    c.roundRect(M, PAGE_H - 520, left_w, 340, 14, fill=1, stroke=0)
    draw_label(c, "COMMUNITY ASSET", M + 20, PAGE_H - 222)
    c.setFillColor(INK)
    c.setFont("DengBold", 16)
    c.drawString(M + 20, PAGE_H - 256, "真实问题与真实分歧")
    points = [
        "长回答包含案例、数据、经历和立场，适合训练证据区分。",
        "同一问题下存在时间跨度和观点变化，可呈现认知演化。",
        "搜索、热榜、全网检索和直答能力可以组合成研究流程。",
        "用户不再只消费答案，还能检查答案背后的条件。",
    ]
    for idx, point in enumerate(points):
        y = PAGE_H - 295 - idx * 58
        c.setFillColor(ACCENT)
        c.circle(M + 24, y + 6, 3, fill=1, stroke=0)
        draw_text(c, point, M + 36, y + 16, left_w - 52, 9.6, 16, MUTED)

    right_x = M + left_w + 24
    right_w = CONTENT_W - left_w - 24
    metrics = [
        ("场景价值", "把“看回答”升级为比较、核验和决策。"),
        ("社区回馈", "高质量回答获得新的结构化入口和再使用价值。"),
        ("可扩展性", "可延伸到消费决策、职业选择、公共议题和学习教育。"),
        ("产品边界", "主动展示不确定性，不制造“AI 永远正确”的错觉。"),
    ]
    for idx, (title, body) in enumerate(metrics):
        y = PAGE_H - 230 - idx * 88
        c.setFillColor(PAPER)
        c.roundRect(right_x, y - 66, right_w, 68, 10, fill=1, stroke=0)
        c.setFillColor(ACCENT)
        c.setFont("DengBold", 9)
        c.drawString(right_x + 16, y - 24, title)
        draw_text(c, body, right_x + 16, y - 34, right_w - 32, 9.2, 15, MUTED)

    c.setFillColor(ACCENT)
    c.roundRect(M, 104, CONTENT_W, 92, 13, fill=1, stroke=0)
    c.setFillColor(PAPER)
    c.setFont("DengBold", 17)
    c.drawString(M + 22, 159, "从“问答社区”到“可检查的知识路径”")
    draw_text(
        c,
        "因问不替代知乎回答，也不把多元观点压成一个声音。它把回答重新组织成用户可以主动探索的认知地图。",
        M + 22,
        144,
        CONTENT_W - 44,
        10.5,
        17,
        HexColor("#DCEBEF"),
    )


def draw_roadmap(c):
    page_base(c, 8, "07 / 计划", dark=True)
    draw_label(c, "ROADMAP & METRICS", M, PAGE_H - 82)
    c.setFillColor(PAPER)
    c.setFont("DengBold", 22)
    c.drawString(M, PAGE_H - 111, "先证明可用，再逐步接入真实数据。")

    phases = [
        ("现在", "静态 Demo", "4 个案例、32 条证据、12 种结果分支。建立完整交互和视觉语言。"),
        ("下一步", "授权数据", "接入知乎搜索、热榜、全网搜索和直答；保存原文片段、作者与时间。"),
        ("再下一步", "研究 Agent", "用 LangGraph 编排条件拆解、证据抽取、冲突发现和多视角核验。"),
        ("长期", "社区产品", "沉淀可分享的研究卡，接入内容创作者、学习者和机构知识库。"),
    ]
    y = PAGE_H - 188
    for idx, (stage, title, body) in enumerate(phases):
        yy = y - idx * 91
        c.setFillColor(HexColor("#1B1D20"))
        c.roundRect(M, yy - 66, CONTENT_W, 68, 10, fill=1, stroke=0)
        c.setFillColor(BG if idx < 2 else HexColor("#80949D"))
        c.setFont("DengBold", 8)
        c.drawString(M + 16, yy - 18, stage)
        c.setFillColor(PAPER)
        c.setFont("DengBold", 12)
        c.drawString(M + 70, yy - 20, title)
        draw_text(c, body, M + 174, yy - 16, CONTENT_W - 194, 8.6, 14, HexColor("#AEBBC6"))

    c.setFillColor(BG)
    c.setFont("DengBold", 11)
    c.drawString(M, 238, "下一阶段验收指标")
    metrics = [
        ("证据可追溯率", "100%"),
        ("结论翻转解释覆盖", "≥ 90%"),
        ("来源打开成功率", "≥ 98%"),
        ("移动端核心流程", "≤ 3 分钟"),
    ]
    col_w = (CONTENT_W - 24) / 4
    for idx, (label, value) in enumerate(metrics):
        x = M + idx * (col_w + 8)
        c.setFillColor(HexColor("#1B1D20"))
        c.roundRect(x, 151, col_w, 66, 8, fill=1, stroke=0)
        c.setFillColor(PAPER)
        c.setFont("DengBold", 20)
        c.drawString(x + 12, 185, value)
        c.setFillColor(HexColor("#8FA2AD"))
        c.setFont("Deng", 7.8)
        c.drawString(x + 12, 164, label)

    c.setFillColor(PAPER)
    c.setFont("DengBold", 29)
    c.drawString(M, 94, "因问")
    c.setFillColor(BG)
    c.setFont("DengBold", 13)
    c.drawString(M + 72, 102, "让答案先经过条件，再经过证据。")
    c.setFillColor(HexColor("#8FA2AD"))
    c.setFont("Deng", 8)
    c.drawRightString(PAGE_W - M, 94, "唐梓翔 · 2026 知乎黑客松 S3")


def build():
    register_fonts()
    OUT.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUT), pagesize=A4)
    c.setTitle("因问 - 产品说明计划书")
    c.setAuthor("唐梓翔")
    c.setSubject("知乎黑客松 S3 AI × 知识与探索参赛作品")
    draw_cover(c)
    c.showPage()
    draw_problem(c)
    c.showPage()
    draw_concept(c)
    c.showPage()
    draw_innovation(c)
    c.showPage()
    draw_experience(c)
    c.showPage()
    draw_tech(c)
    c.showPage()
    draw_ecosystem(c)
    c.showPage()
    draw_roadmap(c)
    c.showPage()
    c.save()
    print(OUT)


if __name__ == "__main__":
    build()
