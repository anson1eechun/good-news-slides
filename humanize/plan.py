"""Single source for the Humanize PPT contracts and the open-slide speaker notes.

Run:  python3 humanize/plan.py
Writes humanize/run/{deck_brief.md, ast_outline.md, slide_plan.json, speaker_intent.md, asset_manifest.md}
and replaces the `notes` export in slides/good-news-game/index.tsx with the
per-page script in humanize/speech-script.md.
"""

import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
RUN = ROOT / "humanize" / "run"
DECK = ROOT / "slides" / "good-news-game" / "index.tsx"

NONE = {"needed": False, "kind": "none"}


def media(diagram=None):
    dia = (
        {"needed": True, "kind": "svg-html", "purpose": diagram, "slot": "inline",
         "asset_path": None, "prompt_hint": diagram}
        if diagram else NONE
    )
    return {"image": NONE, "diagram": dia, "video": NONE}


# (role, section, title, message, visible_content, intent, notes, media, layout_hint)
# notes stay None here: the speaker notes come from humanize/speech-script.md (see load_notes).
SLIDES = [
    ("hook", "封面", "好消息見報之後，誰在買、誰在賣？",
     "用 2026 年 7 月營收公告的三檔股票，看一則好消息從公司走到散戶手上時發生了什麼。",
     ["經濟學 PBL・資訊不對稱的賽局", "好消息見報之後，誰在買、誰在賣？", "南亞科、華邦電、台積電", "組別與成員（待填）"],
     "開場，交代題目和三檔股票。",
     None,
     media(), "報紙刊頭：粗細雙線、宋體大標"),
    ("hook", "開場", "是法人把股票倒給你，還是你只是來晚了？",
     "把聽眾放進 8/05 開盤追價者的位置：469 買進、445 收盤。",
     ["2026/08/05 09:00 開盤", "前一天南亞科公布 7 月營收年增 719.61%，股價漲停", "你在開盤買進 469 元", "收盤 445 元，−5.1%",
      "是法人把股票倒給你，還是你只是來晚了？"],
     "讓聽眾從旁觀者變成當事人，帶出整份報告的問題。",
     None,
     media(), "深色頁，三步揭示：469 → 445 → 問句"),
    ("tension", "調查起點", "我們一開始以為，答案很簡單",
     "原本假設：散戶追利多 → 法人趁機倒貨 → 散戶被套牢；我們拿資料去驗證。",
     ["散戶追利多 → 法人趁機倒貨 → 散戶被套牢", "查三檔股票 7/30–8/11 的股價與三大法人買賣超",
      "南亞科（主角）、華邦電（同是記憶體股）、台積電（營收穩定的大型股）", "查完之後，有兩段跟我們想的不一樣"],
     "把原本的題目講成一個待驗證的假設，埋下『有兩段不一樣』的懸念。",
     None,
     media("三段假設鏈"), "三個方框加箭頭；三個案例標籤"),
    ("context", "一、新聞出來之前", "8/04 的新聞：南亞科 7 月營收大爆發",
     "新聞上的數字確實驚人：438.68 億、年增 719.61%、月增 49.27%。",
     ["7 月營收 438.68 億元", "年增 +719.61%", "月增 +49.27%", "1–7 月累計 1,755 億元，年增 660.87%",
      "公司說明：月增來自合約換約，新合約 7/07 生效", "美系外資：DDR4 第三季合約價 +30%，目標價 580 元"],
     "先讓聽眾看到新聞版本的故事，下一頁再翻轉。",
     None,
     media(), "三格大數字＋左線引述"),
    ("proof", "一、新聞出來之前", "可是在新聞出來前，股價已經先漲了 33%",
     "7/30 低點 328 到 8/04 收盤 436，公告前已漲 32.9%；8/05 開 469、收 445。",
     ["南亞科 7/30–8/11 價格路徑", "公告前（7/30 → 8/04）+32.9%", "8/05 開盤 469、收盤 445", "8/10 漲停 502", "公告後到 8/11 再漲 12.2%"],
     "用一張圖翻轉上一頁：新聞出來時，價格早就動了。",
     None,
     media("南亞科價格路徑折線圖，標出公告日與 8/05 開收盤"), "SVG 折線圖，公告前區塊淡紅底"),
    ("method", "一、新聞出來之前", "股價在意的是：比大家猜的好多少",
     "股價反應 ≈ 實際 − 預期；8/04 的公告比較像對答案。",
     ["股價反應 ≈ 實際公布的數字 − 大家原本的預期", "Fama（1970）效率市場", "Ball & Brown（1968）",
      "所以 8/04 的公告比較像對答案"],
     "給上一頁的現象一個理論解釋。",
     None,
     media(), "報紙橫線夾住的公式＋兩條引用"),
    ("proof", "一、新聞出來之前", "同樣先漲一大段，華邦電隔天卻又多漲 8%",
     "三檔比較：南亞科隔天輸大盤 0.82%，華邦電贏 8.2%，台積電 +0.2%；預期差不是萬用解釋。",
     ["南亞科：公告前 +32.9%，隔天 +2.06% vs 大盤 +2.88%，−0.82%",
      "華邦電：公告前 +38.0%，隔天 +9.79% vs +1.59%，+8.20%",
      "台積電：公告前 −2.27%，隔天 +0.63% vs +0.43%，+0.20%",
      "8/10 記憶體股一起漲，分不出營收驚喜和族群行情"],
     "第一次讓資料反駁理論，建立『我們誠實面對資料』的信任。",
     None,
     media("超額報酬橫向長條"), "表格列＋正負長條"),
    ("tension", "二、誰先知道", "股價比新聞早了 33%。那，是誰比新聞早？",
     "轉場：從『價格先動』走到『誰先知道』。",
     ["二、誰先知道", "股價比新聞早了 33%。", "那，是誰比新聞早？"],
     "換段落，讓聽眾喘口氣並接住下一個問題。",
     None,
     media(), "深色轉場頁"),
    ("method", "二、誰先知道", "同一個消息，四種人在不同時間知道",
     "公司 7/07 → 法人 7/30–8/04 → 分析師 8/04 前後 → 散戶 8/05 早上；法人先知道是推論。",
     ["7/07 公司：新合約生效", "7/30–8/04 法人：股價先漲 32.9%，8/04 法人買超 26,361 張",
      "8/04 前後 券商分析師：目標價 580", "8/05 09:00 散戶：開盤 469 買進", "『法人先知道』是推論，不是直接證據"],
     "把資訊不對稱講成一條時間線，並主動標出推論的界線。",
     None,
     media("四站時間線，標出公告分界"), "橫向時間軸四站，散戶站標紅"),
    ("method", "二、誰先知道", "三個賽局模型，剛好對上時間線的三段",
     "公告前＝Kyle 知情交易；公告時＝Spence、Crawford–Sobel 訊號與廉價溝通；公告後＝Akerlof 逆選擇。",
     ["公告前：知情交易 Kyle（1985）", "公告時：訊號與廉價溝通 Spence（1973）、Crawford & Sobel（1982）",
      "公告後：逆選擇 Akerlof（1970）", "Grossman & Stiglitz（1980）：資訊有成本"],
     "把課堂理論掛到時間線上，取代原版的三張理論卡片。",
     None,
     media(), "箭頭色帶分三段＋三欄說明"),
    ("method", "二、誰先知道", "追價的人，看不到法人手上的牌",
     "示意支付矩陣：追價結果 +3 到 −5 全看法人；法人續抱機率要 > 5/8 追價才划算；沒有純策略均衡。",
     ["支付矩陣（示意）：追價／觀望 × 續抱／出貨", "追價：+3 或 −5，取決於法人", "法人續抱機率 > 5/8，追價期望值才 > 0",
      "這個賽局沒有穩定解"],
     "用賽局把『看不到對手的牌』具體化，並修正原版錯誤的均衡說法。",
     None,
     media("2×2 支付矩陣"), "左矩陣、右 5/8 大數字"),
    ("proof", "二、誰先知道", "8/05 法人還在買，只是買得少了",
     "三大法人合計：8/04 +26,361、8/05 +8,149（剩 31%）、8/10 +32,226、8/11 +15,315；只有自營商賣。",
     ["三大法人合計買超長條圖", "8/05 剩前一天的 31%", "外資 +7,255、投信 +3,917、自營商 −3,023", "8/10 外資又買超 30,510 張，股價漲停"],
     "第一個被資料推翻的假設：法人倒貨。",
     None,
     media("南亞科三大法人合計買超長條"), "左長條圖、右 8/05 拆解"),
    ("proof", "二、誰先知道", "華邦電的外資：公告當天賣，公告後買回來",
     "華邦電外資 8/07 −43,331、之後兩天 +56,916；台積電張數小但金額約 84 億、股價只動 0.63%。",
     ["華邦電外資：8/07 −43,331、8/10 +19,044、8/11 +37,872", "台積電外資：8/10 +119、8/11 +3,498（約 84 億元）",
      "我們的解讀：台積電被太多人盯著，營收很難讓人意外"],
     "用兩檔對照補完籌碼面，提醒張數不等於金額。",
     None,
     media("華邦電與台積電外資買賣超，同一比例"), "左右兩個小圖"),
    ("tension", "三、風險藏在哪", "沒有人倒貨。那追高的風險，到底藏在哪？",
     "轉場：風險在景氣循環、槓桿、自己的腦袋。",
     ["三、風險藏在哪", "沒有人倒貨。", "那追高的風險，到底藏在哪？", "景氣循環、槓桿，還有自己的腦袋"],
     "從『誰騙了你』轉到『風險在哪』。",
     None,
     media(), "深色轉場頁"),
    ("method", "三、風險藏在哪", "年增 720%，有一大半是因為去年太差",
     "循環股：股價比獲利早一步，獲利創高時本益比看起來最低；年增 719.61% 來自低基期加換約。",
     ["獲利 E 與股價 P 的循環示意圖", "股價比獲利早一步", "公司說明：低基期加換約，不代表能一直成長", "循環股的低本益比，常常出現在景氣高點"],
     "讓聽眾知道『營收創高』和『便宜』是兩回事。",
     None,
     media("E 與 P 相位差的循環示意圖"), "雙曲線示意圖"),
    ("method", "三、風險藏在哪", "借六成買股票，跌 22% 就要補錢",
     "融資六成：股價 −22% 碰到 130% 追繳線，本金 −55%；南亞科個股融資資料缺，只講機制。",
     ["堆疊長條：借款 60 + 本金 40 / 30 / 18", "維持率 166.7% → 150% → 130%（追繳線）", "股價 −22% → 本金 −55%",
      "維持率＝股票市值 ÷ 借款；60 × 130%＝78"],
     "把槓桿的放大效果算給聽眾看，同時標清楚這次沒有個股融資證據。",
     None,
     media("融資堆疊長條圖與追繳線"), "左堆疊長條、右 −22% → −55%"),
    ("method", "三、風險藏在哪", "看到漲停才進場，跌了又捨不得賣",
     "追高的三個時刻各對應一組偏誤：從眾／資訊串流、過度自信、損失趨避與處置效應。",
     ["看到新聞「大家都在買」：從眾、資訊串流", "按下買進「這個我懂」：過度自信", "被套住之後「等回本再賣」：損失趨避、處置效應"],
     "把五個行為偏誤串成一個人的心路歷程，取代原版五張卡片。",
     None,
     media(), "三欄，每欄一句內心話"),
    ("method", "三、風險藏在哪", "沒有人說謊，好消息還是一路被放大",
     "公司 → 券商 → 媒體 → 散戶，每一手各有誘因；Black（1986）雜訊。",
     ["公司：公布創高營收｜股價、募資更順", "券商：目標價 580｜交易量、客戶關係", "媒體：「創高」「漲停」標題｜點擊率",
      "散戶：看到標題才進場｜用全價買進", "Black（1986）：雜訊"],
     "把誘因講成一條傳遞鏈，收在散戶付全價。",
     None,
     media(), "四個節點加箭頭，散戶節點反白"),
    ("proof", "四、回頭驗證", "回到 8/05 開盤買進的那個人",
     "469 買進：8/05 −5.1%、8/06 −2.1%、8/07 −2.6%、8/10 +7.0%、8/11 +4.3%；他付了全價，沒有被套。",
     ["買進價 469 元", "8/05 445（−5.1%）、8/06 459（−2.1%）、8/07 457（−2.6%）、8/10 502（+7.0%）、8/11 489（+4.3%）",
      "法人沒有倒貨給他，三個交易日後還賺 7%", "換一個月份、換一檔股票，可能就是另一個結局"],
     "回收開場的懸念，給出比『被套牢』更精確的答案。",
     None,
     media(), "深色頁，五天收盤格"),
    ("takeaway", "四、回頭驗證", "回頭看我們的假設：三段只站得住一段",
     "散戶追利多：成立（強）；法人趁機倒貨：資料不支持；散戶被套牢：證據偏弱。",
     ["散戶追利多：成立｜價格資料，證據強", "法人趁機倒貨：資料不支持｜證交所籌碼", "散戶被套牢：證據偏弱｜三天後 +7.0%、無個股融資資料",
      "其他發現：隔天法人買盤剩 31%（中強）、南亞科輸大盤 0.82%（中）、華邦電贏大盤 8.2%（中）"],
     "誠實結算：題目的假設被自己的資料修正，這是報告最有價值的地方。",
     None,
     media(), "三欄假設框，逐一蓋章（分三步）"),
    ("takeaway", "四、回頭驗證", "下次看到利多新聞，下單前先問四件事",
     "四個問題各附南亞科這次的答案；不要用大家都知道的消息去賭大家還不知道的結果。",
     ["公告前，股價已經漲了多少？", "公告隔天，法人還在買嗎？", "現在是不是景氣循環的高點？", "如果跌 22%，我撐得住嗎？",
      "不要用大家都知道的消息，去賭大家還不知道的結果。"],
     "把分析變成聽眾帶得走的檢查動作。",
     None,
     media(), "四列：編號、問題、南亞科這次"),
    ("takeaway", "四、回頭驗證", "這份報告回答不了的事",
     "研究限制四點，加一個制度問題留給全班。",
     ["只看 3 檔、1 個月份，是個案", "沒有分析師共識預期", "沒有南亞科每日融資餘額", "分不開營收驚喜和族群行情",
      "想問大家：揭露時間是不是讓散戶永遠慢一步？"],
     "交代限制，並把制度面的反思丟給聽眾，引出 Q&A。",
     None,
     media(), "左限制清單、右深色提問框"),
    ("takeaway", "結尾", "營收回答公司好不好；股價回答這個價錢還划不划算",
     "一句帶走的話，加一個問自己的問題。",
     ["營收回答的是：這家公司好不好。", "股價回答的是：這個價錢，現在還划不划算。", "下次看到好消息，先問自己：這件事，我是第幾個知道的？", "謝謝聆聽　歡迎提問"],
     "收束成一句可以複述的話。",
     None,
     media(), "深色收尾頁"),
    ("context", "參考資料", "參考資料（依發布日期排序）",
     "中文新聞來源 1/2。", ["經濟日報、風傳媒、鉅亨網、聯合新聞網（8/04–8/06）"], "備查，不用唸。", None, media(), "懸掛縮排"),
    ("context", "參考資料", "參考資料（續）",
     "中文新聞來源 2/2 與價格籌碼資料。", ["中央社、風傳媒、理財周刊、CMoney", "證交所、Goodinfo 價格與籌碼資料"],
     "備查，不用唸。", None, media(), "懸掛縮排＋資料來源"),
]

BRIEF = """# Deck Brief

- 題目：好消息見報之後，誰在買、誰在賣？（資訊不對稱的賽局）
- 場合：經濟學 PBL 課堂小組報告；講稿以約 15 分鐘估算
- 聽眾：同班同學與老師。多數人聽過南亞科、台積電，有些人自己有在買股票；懂基本經濟學，但不一定看過三大法人籌碼或事件研究
- 初始狀態：「營收創新高＝股價該漲」；「散戶虧錢是被法人坑」
- 目標狀態：好消息見報時常已被定價；追高的風險在付全價、景氣循環、槓桿和自己的行為；「法人倒貨」在這個個案裡資料不支持
- 核心張力：我們原本的題目假設（散戶追利多 → 法人倒貨 → 散戶被套牢）vs. 我們自己查到的資料
- 成功標準：聽眾說得出南亞科公告前已漲 33%；說得出「法人倒貨」不成立；記得下單前四個問題中的至少一個
- 渲染：open-slide（React 1920×1080），講稿在 index.tsx 的 notes export

## 為什麼原版太像 AI

- 每頁同一個模子：小標籤＋標題＋卡片格＋紅線結論句
- 「不是 X，而是 Y」句型出現五次以上
- 開頭先放 Roadmap 和三頁數據，聽眾還不知道為什麼要看這些數字
- 理論用卡片堆疊（三個賽局、五個偏誤），沒有接到證據上
- 結尾有檢查清單、四層反思、結論三次收尾
- 題目說「散戶立刻被套牢」，自己的證據卻說不成立，這個轉折被藏在第 17 頁的表格裡
- 支付矩陣的「均衡（觀望, 續抱）」說法有誤：在那組數字下沒有純策略均衡
"""


SCRIPT = ROOT / "humanize" / "speech-script.md"


def load_notes() -> list:
    """One note per slide from speech-script.md, keyed by its 【第 N 頁】 headings.

    The first page of each part also gets the part's heading, so whoever speaks
    that part sees where it starts; the Q&A appendix is added to the last page.
    """
    pages, section, current, appendix = {}, None, None, []
    for raw in SCRIPT.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("# "):
            continue
        if line.startswith("## "):
            section, current = line[3:], None
            continue
        m = re.fullmatch(r"### 【第 (\d+) 頁】", line)
        if m:
            current = int(m.group(1))
            pages[current] = [f"〔{section}〕"] if section else []
            section = None
            continue
        if current is None:
            if section == "附錄：問答準備":
                appendix.append(line.removeprefix("- ").replace("**", ""))
            continue
        pages[current].append(line)
    if appendix and pages:
        pages[max(pages)] += ["", "〔附錄：問答準備，不用唸〕"] + appendix
    return ["\n".join(pages[i]) if i in pages else None for i in range(1, len(SLIDES) + 1)]


def ts_string(s: str) -> str:
    return "`" + s.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${") + "`"


def main():
    notes = load_notes()
    plan = []
    for i, (role, section, title, message, visible, intent, _notes, med, layout) in enumerate(SLIDES, 1):
        plan.append({
            "slide_id": f"S{i:02d}",
            "role": role,
            "section": section,
            "title": title,
            "message": message,
            "visible_content": visible,
            "speaker_intent": intent,
            "media": med,
            "layout_hint": layout,
            "recommended_renderer": "open-slide",
        })
    RUN.mkdir(parents=True, exist_ok=True)
    (RUN / "slide_plan.json").write_text(json.dumps(plan, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (RUN / "deck_brief.md").write_text(BRIEF, encoding="utf-8")

    arc = [
        "# AST Outline\n",
        "## Audience\n同班同學與老師；懂基本經濟學，對籌碼資料和事件研究不熟。\n",
        "## State\n- Initial：好消息＝該買；散戶虧錢是被法人坑。\n"
        "- Desired：好消息見報時常已被定價；風險在付全價、循環、槓桿與行為；倒貨說在本例不成立。\n"
        "- Tension：題目自己的假設，被自己的資料推翻一半。\n",
        "## Arc\n開場情境（469 → 445）→ 假設 → 一、新聞出來之前 → 二、誰先知道 → 三、風險藏在哪 → 四、回頭驗證（回到開場那個人、假設結算）→ 一句收尾\n",
        "## Transfer",
    ]
    for p in plan:
        arc.append(f"- {p['slide_id']} / {p['role']}｜{p['section']}：{p['title']} — {p['speaker_intent']}")
    (RUN / "ast_outline.md").write_text("\n".join(arc) + "\n", encoding="utf-8")

    lines = ["# Speaker Intent\n"]
    for p, note in zip(plan, notes):
        lines.append(f"## {p['slide_id']}｜{p['title']}\n")
        lines.append(f"- 這頁要做的事：{p['speaker_intent']}")
        lines.append(f"- 這頁的一句話：{p['message']}\n")
        if note:
            lines.append(note + "\n")
    (RUN / "speaker_intent.md").write_text("\n".join(lines), encoding="utf-8")

    assets = ["# Asset Manifest\n", "全份不用照片或影片；圖表都以 SVG／HTML 在 open-slide 內繪製，數據取自原版簡報。\n"]
    for p in plan:
        d = p["media"]["diagram"]
        if d["needed"]:
            assets.append(f"- {p['slide_id']}：diagram（svg-html）— {d['purpose']}")
    (RUN / "asset_manifest.md").write_text("\n".join(assets) + "\n", encoding="utf-8")

    body = ",\n".join("  " + (ts_string(n) if n else "undefined") for n in notes)
    block = (
        "// @notes-begin (generated from humanize/speech-script.md by humanize/plan.py)\n"
        "export const notes: (string | undefined)[] = [\n" + body + ",\n];\n"
        "// @notes-end"
    )
    src = DECK.read_text(encoding="utf-8")
    new, n = re.subn(r"// @notes-begin.*?// @notes-end", lambda _: block, src, flags=re.S)
    assert n == 1, "notes markers not found"
    DECK.write_text(new, encoding="utf-8")
    print(f"wrote {len(plan)} slides to {RUN} and notes to {DECK.name}")


if __name__ == "__main__":
    main()
