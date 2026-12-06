import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { Step, Steps, useSlidePageNumber } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

// 財經報紙的版面：米色紙、黑墨、一個紅色。
// 台股慣例：紅色 = 漲／買超，綠色 = 跌／賣超。
export const design: DesignSystem = {
  palette: { bg: '#f2eee4', text: '#17140f', accent: '#c4271c' },
  fonts: {
    display: '"Songti TC", "Noto Serif TC", "PMingLiU", serif',
    body: '"PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif',
  },
  typeScale: { hero: 150, body: 34 },
  radius: 4,
};

const UP = 'var(--osd-accent)';
const DOWN = '#15784a';
const UP_ON_DARK = '#f2604c';
const DOWN_ON_DARK = '#4cc48a';
const MUTED = '#6e665a';
const MUTED_ON_DARK = '#a59d8f';
const RULE = '#cbc2b0';
const TINT_UP = 'rgba(196, 39, 28, 0.08)';
const NUM = '"Helvetica Neue", -apple-system, "PingFang TC", Arial, sans-serif';
const PAD_X = 140;

const fill: CSSProperties = {
  width: '100%',
  height: '100%',
  position: 'relative',
  fontFamily: 'var(--osd-font-body)',
};
const serif: CSSProperties = { fontFamily: 'var(--osd-font-display)', fontWeight: 900 };
const num: CSSProperties = { fontFamily: NUM, fontVariantNumeric: 'tabular-nums' };

// ---------- 共用元件 ----------

const pad2 = (n: number) => String(n).padStart(2, '0');

const PageNo = ({ color = MUTED }: { color?: string }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <span style={{ ...num, color, whiteSpace: 'nowrap' }}>
      {pad2(current)} / {pad2(total)}
    </span>
  );
};

// Masthead and footer live inside Paper on purpose: open-slide's inline editor
// traces a text prop back only one component level, so section and source
// stay editable from each page only while Paper renders them itself.
const Paper = ({
  section,
  source,
  children,
}: {
  section?: string;
  source?: string;
  children: ReactNode;
}) => (
  <div style={{ ...fill, background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <div
      style={{
        position: 'absolute',
        left: PAD_X,
        right: PAD_X,
        top: 48,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        paddingBottom: 14,
        borderBottom: '3px solid currentColor',
        fontSize: 24,
      }}
    >
      <span style={{ ...serif, letterSpacing: '0.06em' }}>好消息見報之後</span>
      <span style={{ letterSpacing: '0.14em', color: MUTED }}>{section}</span>
    </div>
    <div style={{ position: 'absolute', left: PAD_X, right: PAD_X, top: 150 }}>{children}</div>
    <div
      style={{
        position: 'absolute',
        left: PAD_X,
        right: PAD_X,
        bottom: 42,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        gap: 60,
        fontSize: 22,
        lineHeight: 1.45,
        color: MUTED,
      }}
    >
      <div style={{ maxWidth: 1440 }}>{source}</div>
      <PageNo />
    </div>
  </div>
);

const Dark = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      ...fill,
      background: 'var(--osd-text)',
      color: 'var(--osd-bg)',
    }}
  >
    {children}
    <div style={{ position: 'absolute', right: PAD_X, bottom: 42, fontSize: 22 }}>
      <PageNo color={MUTED_ON_DARK} />
    </div>
  </div>
);

const Title = ({ children, size = 68 }: { children: ReactNode; size?: number }) => (
  <h2 style={{ ...serif, margin: 0, fontSize: size, lineHeight: 1.2, letterSpacing: '0.01em' }}>
    {children}
  </h2>
);

const Up = ({ children }: { children: ReactNode }) => <span style={{ color: UP }}>{children}</span>;
const Down = ({ children }: { children: ReactNode }) => (
  <span style={{ color: DOWN }}>{children}</span>
);

// ---------- 01 封面 ----------

const Cover: Page = () => (
  <div style={{ ...fill, background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <div
      style={{
        position: 'absolute',
        left: PAD_X,
        right: PAD_X,
        top: 84,
        borderTop: '14px solid currentColor',
        paddingTop: 8,
      }}
    >
      <div
        style={{ borderTop: '2px solid currentColor', paddingTop: 22, display: 'flex', justifyContent: 'space-between', fontSize: 28, letterSpacing: '0.12em', minWidth: '0px', minHeight: '0px', maxWidth: 'none', maxHeight: 'none', flexShrink: '0', flexGrow: '0', flexBasis: 'auto', width: '2632.76px', height: '66px', translate: '-992.76px -17.99px' }}
      >
        <span>{''}</span>
        <span>資訊不對稱的賽局</span>
        <span>2026 年 7 月營收公告個案</span>
      </div>
    </div>

    <div style={{ position: 'absolute', left: PAD_X, right: PAD_X, top: 300 }}>
      <h1
        style={{
          ...serif,
          margin: 0,
          fontSize: 'var(--osd-size-hero)',
          lineHeight: 1.14,
          letterSpacing: '0.01em',
        }}
      >
        好消息見報之後，
        <br />
        誰在買、誰在賣<span style={{ color: UP }}>？</span>
      </h1>
      <p style={{ margin: '44px 0 0', fontSize: 40, lineHeight: 1.5, color: MUTED }}>
        南亞科、華邦電、台積電：營收公告前後的股價與法人籌碼
      </p>
    </div>

    <div
      style={{
        position: 'absolute',
        left: PAD_X,
        right: PAD_X,
        top: 860,
        borderTop: '2px solid currentColor',
        paddingTop: 24,
        fontSize: 28,
        lineHeight: 1.7,
      }}
    >
      <div>第 __8__ 組 報告日期 ___115___ / __12__ / __8__</div>
      <div>成員： 王賢頎、李鈞盛、林允謙、廖佑展、黃仁佑、陳相宇______________________________________________</div>
    </div>
  </div>
);

// ---------- 02 開場情境 ----------

const PriceBlock = ({
  label,
  price,
  tail,
  color,
}: {
  label: string;
  price: string;
  tail: string;
  color?: string;
}) => (
  <div>
    <div style={{ fontSize: 36, color: MUTED_ON_DARK, marginBottom: 6 }}>{label}</div>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, color }}>
      <span style={{ ...num, fontSize: 220, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.02em' }}>
        {price}
      </span>
      <span style={{ ...num, fontSize: 56, fontWeight: 600 }}>{tail}</span>
    </div>
  </div>
);

const Hook: Page = () => (
  <Dark>
    <div style={{ position: 'absolute', left: PAD_X, right: PAD_X, top: 120 }}>
      <div style={{ ...num, fontSize: 30, letterSpacing: '0.12em', color: MUTED_ON_DARK }}>
        2026 / 08 / 05（三）　09:00 開盤
      </div>
      <p style={{ margin: '28px 0 0', fontSize: 40, lineHeight: 1.6 }}>
        前一天，南亞科公布 7 月營收：年增{' '}
        <b style={{ ...num, color: UP_ON_DARK }}>719.61%</b>，股價當天漲停。
      </p>
    </div>

    <div
      style={{
        position: 'absolute',
        left: PAD_X,
        top: 340,
        display: 'flex',
        alignItems: 'flex-end',
        gap: 90,
      }}
    >
      <Steps>
        <Step>
          <PriceBlock label="你在開盤買進" price="469" tail="元" />
        </Step>
        <Step>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 90 }}>
            <div style={{ ...num, fontSize: 96, color: MUTED_ON_DARK, lineHeight: 1.6 }}>→</div>
            <PriceBlock label="收盤" price="445" tail="−5.1%" color={DOWN_ON_DARK} />
          </div>
        </Step>
      </Steps>
    </div>

    <div style={{ position: 'absolute', left: PAD_X, right: PAD_X, top: 730 }}>
      <Steps>
        <Step>
          <h2 style={{ ...serif, margin: 0, fontSize: 72, lineHeight: 1.3 }}>
            是法人把股票倒給你，
            <br />
            還是你只是來晚了？
          </h2>
        </Step>
      </Steps>
    </div>
  </Dark>
);

// ---------- 03 我們原本的假設 ----------

const ClaimBox = ({ children, strike }: { children: ReactNode; strike?: 'solid' | 'dashed' }) => (
  <div
    style={{
      ...serif,
      position: 'relative',
      fontSize: 50,
      lineHeight: 1.3,
      padding: '26px 40px',
      border: '3px solid currentColor',
      whiteSpace: 'nowrap',
      color: strike ? MUTED : undefined,
    }}
  >
    {children}
    {strike && (
      <div
        style={{
          position: 'absolute',
          left: 24,
          right: 24,
          top: '50%',
          borderTop: `6px ${strike} ${'#c4271c'}`,
        }}
      />
    )}
  </div>
);

const ChainArrow = () => (
  <div style={{ ...num, fontSize: 56, color: MUTED, lineHeight: 1 }}>→</div>
);

const CaseTag = ({ name, role }: { name: string; role: string }) => (
  <div style={{ borderLeft: '6px solid currentColor', paddingLeft: 24 }}>
    <div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.3 }}>{name}</div>
    <div style={{ fontSize: 28, color: MUTED, lineHeight: 1.5 }}>{role}</div>
  </div>
);

const Hypothesis: Page = () => (
  <Paper
    section="調查起點"
    source="資料：證交所三大法人買賣超日報（T86）、Goodinfo、經濟日報、鉅亨網、中央社、優分析"
  >
    <Title>我們一開始以為，答案很簡單</Title>
    <div style={{ display: 'flex', alignItems: 'center', gap: 32, marginTop: 80 }}>
      <ClaimBox>散戶追利多</ClaimBox>
      <ChainArrow />
      <ClaimBox>法人趁機倒貨</ClaimBox>
      <ChainArrow />
      <ClaimBox>散戶被套牢</ClaimBox>
    </div>
    <p style={{ margin: '64px 0 0', fontSize: 34, lineHeight: 1.6, maxWidth: 1480 }}>
      這也是我們原本的報告題目。為了驗證，我們查了三檔股票從 7/30 到 8/11 的股價，還有證交所每天公布的三大法人買賣超。
    </p>
    <div style={{ display: 'flex', gap: 72, marginTop: 56 }}>
      <CaseTag name="南亞科" role="主角：營收爆量" />
      <CaseTag name="華邦電" role="對照：同是記憶體股" />
      <CaseTag name="台積電" role="對照：營收穩定的大型股" />
    </div>
    <p style={{ ...serif, margin: '64px 0 0', fontSize: 40, color: UP }}>
      查完之後，有兩段跟我們想的不一樣。
    </p>
  </Paper>
);

// ---------- 04 新聞上的數字 ----------

const Stat = ({
  label,
  value,
  unit,
  color,
}: {
  label: string;
  value: string;
  unit?: string;
  color?: string;
}) => (
  <div style={{ padding: '26px 0 30px' }}>
    <div style={{ fontSize: 28, color: MUTED, lineHeight: 1.5 }}>{label}</div>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, color, marginTop: 8 }}>
      <span style={{ ...num, fontSize: 104, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
        {value}
      </span>
      {unit && <span style={{ fontSize: 40, fontWeight: 600 }}>{unit}</span>}
    </div>
  </div>
);

const NewsNumbers: Page = () => (
  <Paper
    section="一、新聞出來之前"
    source="資料：經濟日報（money.udn.com/money/story/5710/9670115）、鉅亨網（news.cnyes.com/news/id/6560727）"
  >
    <Title>8/04 的新聞：南亞科 7 月營收大爆發</Title>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1.15fr 1fr 1fr',
        gap: 48,
        marginTop: 72,
        borderTop: '3px solid currentColor',
        borderBottom: '1px solid currentColor',
      }}
    >
      <Stat label="7 月營收" value="438.68" unit="億元" />
      <Stat label="跟去年 7 月比" value="+719.61%" color={UP} />
      <Stat label="跟 6 月比" value="+49.27%" color={UP} />
    </div>
    <p style={{ margin: '18px 0 0', fontSize: 28, color: MUTED }}>
      1–7 月累計 1,755 億元，年增 660.87%
    </p>
    <div style={{ marginTop: 64, borderLeft: '6px solid currentColor', paddingLeft: 32 }}>
      <p style={{ margin: 0, fontSize: 34, lineHeight: 1.6 }}>
        公司說明：月增主要來自合約換約，新合約 <b style={num}>7/07</b> 生效。
      </p>
      <p style={{ margin: '14px 0 0', fontSize: 34, lineHeight: 1.6 }}>
        美系外資：預估 DDR4 第三季合約價 +30%，目標價 <b style={num}>580</b> 元。
      </p>
    </div>
  </Paper>
);

// ---------- 05 南亞科股價路徑 ----------

const DAYS = ['7/30', '7/31', '8/03', '8/04', '8/05', '8/06', '8/07', '8/10', '8/11'];
const px = (i: number) => 110 + i * 182;
const py = (v: number) => 560 - ((v - 300) / 220) * 500;

const PricePath: Page = () => {
  const after: [number, number][] = [
    [3, 436],
    [4, 445],
    [5, 459],
    [6, 457],
    [7, 502],
    [8, 489],
  ];
  const solid = after.map(([i, v]) => `${px(i)},${py(v)}`).join(' ');
  return (
    <Paper
      section="一、新聞出來之前"
      source="7/30 為當日低點，其餘為收盤價；8/05 另標開盤價。7/31、8/03 收盤未取得，以虛線連接。資料：Goodinfo 法人買賣張數表（7/01–8/11），查詢日 2026/12/04"
    >
      <Title>可是在新聞出來前，股價已經先漲了 33%</Title>
      <svg width={1640} height={640} viewBox="0 0 1640 640" style={{ marginTop: 28, display: 'block' }}>
        <rect x={60} y={40} width={px(3) - 60} height={520} fill={TINT_UP} />
        {[300, 350, 400, 450, 500].map((v) => (
          <g key={v}>
            <line x1={60} x2={1610} y1={py(v)} y2={py(v)} stroke={RULE} strokeWidth={1.5} />
            <text x={40} y={py(v) + 8} textAnchor="end" fontSize={22} fill={MUTED} fontFamily={NUM}>
              {v}
            </text>
          </g>
        ))}
        <line x1={px(3)} x2={px(3)} y1={28} y2={560} stroke="#c4271c" strokeWidth={3} strokeDasharray="10 8" />
        <text x={px(3) + 14} y={36} fontSize={26} fill="#c4271c" fontWeight={700}>
          8/04 營收公告
        </text>

        <text x={150} y={120} fontSize={28} fill="#c4271c">
          公告前（7/30 → 8/04）
        </text>
        <text x={146} y={210} fontSize={88} fontWeight={700} fill="#c4271c" fontFamily={NUM}>
          +32.9%
        </text>

        <line
          x1={px(0)}
          y1={py(328)}
          x2={px(3)}
          y2={py(436)}
          stroke="#17140f"
          strokeWidth={5}
          strokeDasharray="14 10"
        />
        <polyline points={solid} fill="none" stroke="#17140f" strokeWidth={5} strokeLinejoin="round" />

        <rect x={px(4) - 16} y={py(469)} width={32} height={py(445) - py(469)} fill={DOWN} />
        <text x={px(4) - 28} y={py(469) - 4} textAnchor="end" fontSize={26} fill={DOWN} fontFamily={NUM} fontWeight={700}>
          開盤 469
        </text>

        <circle cx={px(0)} cy={py(328)} r={10} fill="#f2eee4" stroke="#17140f" strokeWidth={4} />
        {after.map(([i, v]) => (
          <circle key={i} cx={px(i)} cy={py(v)} r={9} fill="#17140f" />
        ))}

        <text x={px(0)} y={py(328) + 50} textAnchor="middle" fontSize={28} fontFamily={NUM} fontWeight={700}>
          328
        </text>
        <text x={px(3) - 18} y={py(436) - 22} textAnchor="end" fontSize={28} fontFamily={NUM} fontWeight={700}>
          436 漲停
        </text>
        <text x={px(4) + 4} y={py(445) + 50} textAnchor="middle" fontSize={28} fontFamily={NUM} fontWeight={700}>
          445
        </text>
        <text x={px(5)} y={py(459) - 24} textAnchor="middle" fontSize={28} fontFamily={NUM}>
          459
        </text>
        <text x={px(6)} y={py(457) + 48} textAnchor="middle" fontSize={28} fontFamily={NUM}>
          457
        </text>
        <text x={px(7)} y={py(502) - 24} textAnchor="middle" fontSize={28} fontFamily={NUM} fontWeight={700}>
          502 漲停
        </text>
        <text x={px(8)} y={py(489) + 50} textAnchor="middle" fontSize={28} fontFamily={NUM}>
          489
        </text>

        <text x={1600} y={520} textAnchor="end" fontSize={28} fill={MUTED}>
          公告後到 8/11：再漲 12.2%
        </text>

        {DAYS.map((d, i) => (
          <text key={d} x={px(i)} y={610} textAnchor="middle" fontSize={24} fill={MUTED} fontFamily={NUM}>
            {d}
          </text>
        ))}
      </svg>
    </Paper>
  );
};

// ---------- 06 預期差 ----------

const Cite = ({ who, children }: { who: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 40, alignItems: 'baseline' }}>
    <div style={{ ...serif, fontSize: 34, lineHeight: 1.4 }}>{who}</div>
    <div style={{ fontSize: 32, lineHeight: 1.6 }}>{children}</div>
  </div>
);

const Surprise: Page = () => (
  <Paper section="一、新聞出來之前">
    <Title>股價在意的是：比大家猜的好多少</Title>
    <div
      style={{
        ...serif,
        marginTop: 72,
        padding: '40px 0',
        borderTop: '3px solid currentColor',
        borderBottom: '3px solid currentColor',
        fontSize: 60,
        lineHeight: 1.3,
        display: 'flex',
        gap: 36,
        alignItems: 'baseline',
        justifyContent: 'center',
      }}
    >
      <span>股價反應</span>
      <span style={{ color: MUTED }}>≈</span>
      <span>實際公布的數字</span>
      <span style={{ color: UP }}>−</span>
      <span style={{ borderBottom: '6px solid #c4271c' }}>大家原本的預期</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30, marginTop: 64 }}>
      <Cite who="Fama（1970）">
        效率市場：公開資訊會很快反映到價格上，只有「意外」的那一塊，還能再推動股價。
      </Cite>
      <Cite who="Ball & Brown（1968）">盈餘公布之前，股價早就反映了大半。</Cite>
    </div>
    <p style={{ ...serif, margin: '64px 0 0', fontSize: 44, lineHeight: 1.4 }}>
      所以 8/04 的公告比較像對答案：大家早就猜到 7 月會很好看。
    </p>
  </Paper>
);

// ---------- 07 三檔比較 ----------

const ZERO = 230;
const PER_PCT = 36;
const CMP_COLS = '250px 300px 200px 200px 1fr';
const BAR_COL_W = 690;

const CompareRow = ({
  name,
  day,
  pre,
  preRange,
  preUp,
  stock,
  market,
  excess,
}: {
  name: string;
  day: string;
  pre: string;
  preRange: string;
  preUp: boolean;
  stock: string;
  market: string;
  excess: number;
}) => {
  const w = Math.max(Math.abs(excess) * PER_PCT, 4);
  const pos = excess >= 0;
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: CMP_COLS,
        alignItems: 'center',
        height: 128,
        borderTop: '1px solid currentColor',
      }}
    >
      <div>
        <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.2 }}>{name}</div>
        <div style={{ ...num, fontSize: 24, color: MUTED }}>隔天＝{day}</div>
      </div>
      <div>
        <div style={{ ...num, fontSize: 44, fontWeight: 700, color: preUp ? UP : DOWN }}>{pre}</div>
        <div style={{ ...num, fontSize: 24, color: MUTED }}>{preRange}</div>
      </div>
      <div style={{ ...num, fontSize: 40, color: UP }}>{stock}</div>
      <div style={{ ...num, fontSize: 40, color: MUTED }}>{market}</div>
      <div style={{ position: 'relative', height: 60 }}>
        <div style={{ position: 'absolute', left: ZERO, top: -34, bottom: -34, borderLeft: '2px solid currentColor' }} />
        <div
          style={{
            position: 'absolute',
            top: 10,
            height: 40,
            left: pos ? ZERO : ZERO - w,
            width: w,
            background: pos ? '#c4271c' : DOWN,
          }}
        />
        <div
          style={{
            ...num,
            position: 'absolute',
            top: 6,
            fontSize: 38,
            fontWeight: 700,
            color: pos ? UP : DOWN,
            ...(pos ? { left: ZERO + w + 16 } : { right: BAR_COL_W - ZERO + w + 16 }),
          }}
        >
          {pos ? '+' : '−'}
          {Math.abs(excess).toFixed(2)}%
        </div>
      </div>
    </div>
  );
};

const Compare: Page = () => (
  <Paper
    section="一、新聞出來之前"
    source="超額報酬＝個股 − 大盤（簡單相減）。華邦電 7/01→7/30 曾先跌 37.6%，7/30 起算的漲幅含反彈。資料：中央社、優分析、證交所（大盤 8/05 +2.88%、8/10 +1.59%、8/11 +0.43%）"
  >
    <Title>同樣先漲一大段，華邦電隔天卻又多漲 8%</Title>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: CMP_COLS,
        marginTop: 56,
        paddingBottom: 12,
        fontSize: 24,
        color: MUTED,
        borderBottom: '3px solid var(--osd-text)',
      }}
    >
      <span>股票</span>
      <span>公告前已經漲了</span>
      <span>公告隔天</span>
      <span>同日大盤</span>
      <span>隔天贏大盤多少</span>
    </div>
    <CompareRow name="南亞科" day="8/05" pre="+32.9%" preRange="7/30 → 8/04" preUp stock="+2.06%" market="+2.88%" excess={-0.82} />
    <CompareRow name="華邦電" day="8/10" pre="+38.0%" preRange="7/30 → 8/07" preUp stock="+9.79%" market="+1.59%" excess={8.2} />
    <CompareRow name="台積電" day="8/11" pre="−2.27%" preRange="7/31 → 8/07" preUp={false} stock="+0.63%" market="+0.43%" excess={0.2} />
    <div style={{ borderTop: '1px solid currentColor' }} />
    <p style={{ margin: '40px 0 0', fontSize: 32, lineHeight: 1.6, maxWidth: 1560 }}>
      預期差說得通南亞科，說不通華邦電。8/10 記憶體股一起漲，我們分不出這 8% 裡，多少是營收驚喜、多少是族群行情。
    </p>
  </Paper>
);

// ---------- 08 轉場：誰先知道 ----------

const Divider = ({ label, children, sub }: { label: string; children: ReactNode; sub?: string }) => (
  <Dark>
    <div
      style={{
        position: 'absolute',
        left: PAD_X,
        right: PAD_X,
        top: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <div style={{ fontSize: 30, letterSpacing: '0.16em', color: UP_ON_DARK }}>{label}</div>
      <h2 style={{ ...serif, margin: '36px 0 0', fontSize: 100, lineHeight: 1.32 }}>{children}</h2>
      {sub && <p style={{ margin: '48px 0 0', fontSize: 36, lineHeight: 1.6, color: MUTED_ON_DARK }}>{sub}</p>}
    </div>
  </Dark>
);

const WhoKnew: Page = () => (
  <Divider label="二、誰先知道">
    股價比新聞早了 33%。
    <br />
    那，是誰比新聞早？
  </Divider>
);

// ---------- 09 時間線 ----------

const Stop = ({
  date,
  who,
  children,
  last,
}: {
  date: string;
  who: string;
  children: ReactNode;
  last?: boolean;
}) => (
  <div style={{ paddingRight: 36 }}>
    <div
      style={{
        width: 26,
        height: 26,
        borderRadius: 13,
        background: last ? '#c4271c' : 'var(--osd-text)',
        marginTop: -13,
      }}
    />
    <div style={{ ...num, fontSize: 42, fontWeight: 700, marginTop: 26, lineHeight: 1.2 }}>{date}</div>
    <div
      style={{
        display: 'inline-block',
        marginTop: 16,
        padding: '4px 16px',
        fontSize: 28,
        fontWeight: 700,
        border: '2px solid currentColor',
        color: last ? UP : undefined,
      }}
    >
      {who}
    </div>
    <p style={{ margin: '18px 0 0', fontSize: 30, lineHeight: 1.55 }}>{children}</p>
  </div>
);

const Timeline: Page = () => (
  <Paper section="二、誰先知道" source="時間軸為示意，不是等比例。資料：經濟日報、鉅亨網、證交所 T86、Goodinfo">
    <Title>同一個消息，四種人在不同時間知道</Title>
    <div style={{ position: 'relative', marginTop: 70 }}>
      <div style={{ display: 'flex', fontSize: 26, color: MUTED, marginBottom: 22 }}>
        <div style={{ width: 820 }}>← 新聞出來之前</div>
        <div style={{ color: UP }}>新聞出來之後 →</div>
      </div>
      <div style={{ borderTop: '4px solid currentColor' }} />
      <div
        style={{
          position: 'absolute',
          left: 790,
          top: 0,
          height: 380,
          borderLeft: '3px dashed #c4271c',
        }}
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr' }}>
        <Stop date="7/07" who="公司">
          新合約生效。7 月營收會跳多少，公司最早有數。
        </Stop>
        <Stop date="7/30–8/04" who="法人">
          產業調查、供應鏈訪查。股價先漲 32.9%，8/04 法人買超 26,361 張。
        </Stop>
        <Stop date="8/04 前後" who="券商分析師">
          預估 DDR4 合約價 +30%，喊出目標價 580 元。
        </Stop>
        <Stop date="8/05 09:00" who="散戶" last>
          看到新聞，開盤 469 元買進。
        </Stop>
      </div>
    </div>
    <div
      style={{
        marginTop: 56,
        padding: '22px 30px',
        background: 'rgba(23, 20, 15, 0.05)',
        fontSize: 28,
        lineHeight: 1.6,
        color: MUTED,
      }}
    >「法人比新聞早知道」是我們從時間差推出來的，不是直接證據；股價先漲，也可能只是記憶體報價在漲。內部人依法不能拿未公開消息交易。</div>
  </Paper>
);

// ---------- 10 三個模型對上時間線 ----------

const Phase = ({
  model,
  who,
  children,
  onCase,
}: {
  model: string;
  who: string;
  children: ReactNode;
  onCase: ReactNode;
}) => (
  <div>
    <div style={{ ...serif, fontSize: 44, lineHeight: 1.3 }}>{model}</div>
    <div style={{ fontSize: 26, color: MUTED, marginTop: 6, lineHeight: 1.4 }}>{who}</div>
    <p style={{ margin: '20px 0 0', fontSize: 30, lineHeight: 1.6 }}>{children}</p>
    <div style={{ marginTop: 22, borderLeft: '6px solid #c4271c', paddingLeft: 20, fontSize: 28, lineHeight: 1.5 }}>
      {onCase}
    </div>
  </div>
);

const PhaseBar = ({ children, first }: { children: ReactNode; first?: boolean }) => (
  <div
    style={{
      background: 'var(--osd-text)',
      color: 'var(--osd-bg)',
      fontSize: 30,
      fontWeight: 700,
      letterSpacing: '0.1em',
      height: 64,
      display: 'flex',
      alignItems: 'center',
      paddingLeft: first ? 28 : 56,
      clipPath: 'polygon(0 0, calc(100% - 30px) 0, 100% 50%, calc(100% - 30px) 100%, 0 100%, 30px 50%)',
      ...(first ? { clipPath: 'polygon(0 0, calc(100% - 30px) 0, 100% 50%, calc(100% - 30px) 100%, 0 100%)' } : {}),
    }}
  >
    {children}
  </div>
);

const Models: Page = () => (
  <Paper
    section="二、誰先知道"
  >
    <Title>三個賽局模型，剛好對上時間線的三段</Title>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 56 }}>
      <PhaseBar first>公告前</PhaseBar>
      <PhaseBar>公告時</PhaseBar>
      <PhaseBar>公告後</PhaseBar>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 64, marginTop: 40 }}>
      <Phase model="知情交易" who="Kyle (1985)" onCase="南亞科：新聞出來前，股價先漲 32.9%">
        有些投資人更早接收到產業訊息就會拆小單，混在一般買賣裡慢慢買，價格就被一路墊高。
      </Phase>
      <Phase
        model="訊號與廉價溝通"
        who="Spence (1973)；Crawford & Sobel (1982)"
        onCase={
          <>
            438.68 億是查得到的事實；
            <br />
            580 元是一個看法
          </>
        }
      >
        營收公告是公開資訊；目標價格是分析師個人的預測。
      </Phase>
      <Phase model="逆選擇" who="Akerlof (1970)" onCase="散戶：8/05 開盤 469 元，照單全收">
        因資訊落差，資訊不足的一方無法判斷當前交易標的真實品質，進而做出不利自身的選擇。
      </Phase>
    </div>
    <p style={{ margin: '44px 0 0', fontSize: 28, lineHeight: 1.6, color: MUTED }}>取得資訊要花錢，價格不可能完全反映資訊，所以先做功課的人才賺得到。</p>
  </Paper>
);

// ---------- 11 追價賽局 ----------

const Cell = ({ retail, inst, bad }: { retail: string; inst: string; bad?: boolean }) => (
  <div
    style={{
      height: 170,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      paddingLeft: 36,
      borderLeft: '1px solid currentColor',
      background: bad ? 'rgba(21, 120, 74, 0.09)' : undefined,
    }}
  >
    <div style={{ ...num, fontSize: 56, fontWeight: 700, lineHeight: 1.2, color: bad ? DOWN : undefined }}>
      散戶 {retail}
    </div>
    <div style={{ ...num, fontSize: 32, color: MUTED, marginTop: 6 }}>法人 {inst}</div>
  </div>
);

const Matrix: Page = () => (
  <Paper
    section="二、誰先知道"
    source="數字為教學示意（單位：相對報酬 %）；−5 參考南亞科 8/05 開盤追價當天的 −5.1%。期望值：3q − 5(1 − q) > 0，得 q > 5/8。"
  >
    <Title>追價的人，看不到法人手上的牌</Title>
    <div style={{ display: 'flex', gap: 72, marginTop: 60 }}>
      <div style={{ width: 1000, position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 1fr' }}>
          <div />
          <div
            style={{
              gridColumn: '2 / 4',
              textAlign: 'center',
              fontSize: 26,
              color: MUTED,
              border: '2px dashed #9a917f',
              borderBottom: 'none',
              padding: '8px 0',
            }}
          >
            法人怎麼選？散戶要等隔天籌碼公布才知道
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '220px 1fr 1fr',
            fontSize: 34,
            fontWeight: 700,
            borderBottom: '3px solid currentColor',
            padding: '18px 0',
          }}
        >
          <div />
          <div style={{ paddingLeft: 36 }}>法人續抱</div>
          <div style={{ paddingLeft: 36 }}>法人出貨</div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '220px 1fr 1fr',
            alignItems: 'center',
            outline: '5px solid #c4271c',
            outlineOffset: -2,
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 700, color: UP, paddingLeft: 24 }}>散戶追價</div>
          <Cell retail="+3" inst="+3" />
          <Cell retail="−5" inst="+4" bad />
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '220px 1fr 1fr',
            alignItems: 'center',
            borderTop: '1px solid currentColor',
            borderBottom: '1px solid currentColor',
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 700, paddingLeft: 24 }}>散戶觀望</div>
          <Cell retail="0" inst="+3" />
          <Cell retail="0" inst="+1" />
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <p style={{ margin: 0, fontSize: 32, lineHeight: 1.6 }}>
          追價這一列，結果從 <b style={num}>+3</b> 到 <b style={{ ...num, color: DOWN }}>−5</b>，全看法人那一欄。
        </p>
        <div style={{ marginTop: 44, borderTop: '3px solid currentColor', paddingTop: 20 }}>
          <div style={{ ...num, fontSize: 120, fontWeight: 700, lineHeight: 1, color: UP }}>5/8</div>
          <p style={{ margin: '16px 0 0', fontSize: 30, lineHeight: 1.6 }}>
            用這組數字算，法人續抱的機率要超過 5/8，追價的期望值才會大於 0。
          </p>
        </div>
        <p style={{ margin: '30px 0 0', fontSize: 28, lineHeight: 1.6, color: MUTED }}>
          這個賽局沒有穩定解：散戶追，法人想出貨；散戶不追，法人寧願續抱。
        </p>
      </div>
    </div>
  </Paper>
);

// ---------- 12 南亞科籌碼 ----------

const NanyaBar = ({
  x,
  value,
  date,
  tag,
  strong,
}: {
  x: number;
  value: number;
  date: string;
  tag: string;
  strong?: boolean;
}) => {
  const h = (value / 35000) * 420;
  return (
    <g>
      <rect x={x} y={480 - h} width={150} height={h} fill="#c4271c" opacity={strong ? 1 : 0.38} />
      <text x={x + 75} y={480 - h - 18} textAnchor="middle" fontSize={34} fontWeight={700} fontFamily={NUM}>
        +{value.toLocaleString('en-US')}
      </text>
      <text x={x + 75} y={524} textAnchor="middle" fontSize={30} fontWeight={700} fontFamily={NUM}>
        {date}
      </text>
      <text x={x + 75} y={560} textAnchor="middle" fontSize={24} fill={MUTED}>
        {tag}
      </text>
    </g>
  );
};

const BreakRow = ({ who, value, sell }: { who: string; value: string; sell?: boolean }) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      padding: '14px 0',
      borderBottom: '1px solid #cbc2b0',
    }}
  >
    <span style={{ fontSize: 32 }}>{who}</span>
    <span style={{ ...num, fontSize: 44, fontWeight: 700, color: sell ? DOWN : UP }}>{value}</span>
  </div>
);

const NanyaChips: Page = () => (
  <Paper
    section="二、誰先知道"
    source="三大法人合計買賣超，單位：張（1 張＝1,000 股）。資料：證交所 T86、Goodinfo（7/01–8/11），查詢日 2026/12/04。8/05 外資全市場買超約 903 億元，史上第三大（鉅亨網）。"
  >
    <Title>8/05 法人還在買，只是買得少了</Title>
    <div style={{ display: 'flex', gap: 80, marginTop: 36 }}>
      <svg width={980} height={580} viewBox="0 0 980 580" style={{ display: 'block' }}>
        <line x1={20} x2={960} y1={480} y2={480} stroke="#17140f" strokeWidth={3} />
        <NanyaBar x={40} value={26361} date="8/04" tag="公告日" />
        <NanyaBar x={280} value={8149} date="8/05" tag="公告隔天" strong />
        <NanyaBar x={520} value={32226} date="8/10" tag="股價漲停" />
        <NanyaBar x={760} value={15315} date="8/11" tag="" />
        <text x={355} y={250} textAnchor="middle" fontSize={30} fill="#c4271c" fontWeight={700}>
          剩前一天的 31%
        </text>
      </svg>
      <div style={{ flex: 1, paddingTop: 20 }}>
        <div style={{ ...serif, fontSize: 40, paddingBottom: 12, borderBottom: '3px solid currentColor' }}>
          8/05 拆開看
        </div>
        <BreakRow who="外資" value="+7,255" />
        <BreakRow who="投信" value="+3,917" />
        <BreakRow who="自營商" value="−3,023" sell />
        <p style={{ margin: '36px 0 0', fontSize: 32, lineHeight: 1.6 }}>
          只有自營商在賣。到了 8/10，外資又買超 <b style={{ ...num, color: UP }}>30,510</b> 張，股價漲停。
        </p>
      </div>
    </div>
  </Paper>
);

// ---------- 13 華邦電與台積電籌碼 ----------

const FlowBar = ({ x, value, date }: { x: number; value: number; date: string }) => {
  const h = Math.max((Math.abs(value) / 45000) * 128, 3);
  const pos = value >= 0;
  return (
    <g>
      <rect x={x} y={pos ? 170 - h : 170} width={130} height={h} fill={pos ? '#c4271c' : DOWN} />
      <text
        x={x + 65}
        y={pos ? 170 - h - 14 : 170 + h + 38}
        textAnchor="middle"
        fontSize={30}
        fontWeight={700}
        fontFamily={NUM}
        fill={pos ? '#c4271c' : DOWN}
      >
        {pos ? '+' : '−'}
        {Math.abs(value).toLocaleString('en-US')}
      </text>
      <text x={x + 65} y={pos ? 210 : 140} textAnchor="middle" fontSize={26} fontFamily={NUM} fill={MUTED}>
        {date}
      </text>
    </g>
  );
};

const FlowPanel = ({ name, note, children, caption }: { name: string; note: string; children: ReactNode; caption: ReactNode }) => (
  <div style={{ flex: 1 }}>
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 20,
        borderBottom: '3px solid currentColor',
        paddingBottom: 10,
      }}
    >
      <span style={{ ...serif, fontSize: 48 }}>{name}</span>
      <span style={{ fontSize: 24, color: MUTED }}>{note}</span>
    </div>
    <svg width={790} height={360} viewBox="0 0 790 360" style={{ display: 'block' }}>
      <line x1={0} x2={790} y1={170} y2={170} stroke="#17140f" strokeWidth={2} />
      {children}
    </svg>
    <p style={{ margin: '4px 0 0', fontSize: 30, lineHeight: 1.6 }}>{caption}</p>
  </div>
);

const OtherChips: Page = () => (
  <Paper
    section="二、誰先知道"
    source="外資買賣超，單位：張；兩張圖同一比例。84 億元以 8/11 收盤價 2,395 元估算。資料：證交所 T86、CMoney、優分析"
  >
    <Title>華邦電的外資：公告當天賣，公告後買回來</Title>
    <div style={{ display: 'flex', gap: 60, marginTop: 40 }}>
      <FlowPanel
        name="華邦電"
        note="8/07（五）盤後公告"
        caption={
          <>
            公告當天外資賣超 4.3 萬張，接下來兩天買回 5.7 萬張。
          </>
        }
      >
        <FlowBar x={90} value={-43331} date="8/07" />
        <FlowBar x={330} value={19044} date="8/10" />
        <FlowBar x={570} value={37872} date="8/11" />
      </FlowPanel>
      <FlowPanel
        name="台積電"
        note="8/10 公告"
        caption={
          <>
            張數很小，但一張 2,395 元：8/11 外資買超約 <b style={num}>84 億元</b>，股價只動 +0.63%。
          </>
        }
      >
        <FlowBar x={170} value={119} date="8/10" />
        <FlowBar x={450} value={3498} date="8/11" />
      </FlowPanel>
    </div>
    <p style={{ ...serif, margin: '34px 0 0', fontSize: 38, lineHeight: 1.4 }}>
      我們的解讀：台積電被太多人盯著，7 月營收很難讓人意外。
    </p>
  </Paper>
);

// ---------- 14 轉場：風險藏在哪 ----------

const WhereRisk: Page = () => (
  <Divider label="三、風險藏在哪" sub="我們找到三個地方：景氣循環、槓桿，還有自己的腦袋。">
    沒有人倒貨。
    <br />
    那追高的風險，到底藏在哪？
  </Divider>
);

// ---------- 15 景氣循環 ----------

const wave = (shift: number) => {
  const pts: string[] = [];
  for (let x = 40; x <= 1600; x += 20) {
    const y = 250 - 150 * Math.cos((2 * Math.PI * (x - shift)) / 1400);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return pts.join(' ');
};
const waveY = (x: number, shift: number) => 250 - 150 * Math.cos((2 * Math.PI * (x - shift)) / 1400);

const Cycle: Page = () => (
  <Paper section="三、風險藏在哪" source="示意圖，不是南亞科的實際數據。公司說明見經濟日報（money.udn.com/money/story/5710/9670115）">
    <Title>年增 720%，有一大半是因為去年太差</Title>
    <svg width={1640} height={470} viewBox="0 0 1640 470" style={{ marginTop: 24, display: 'block' }}>
      <polyline points={wave(1060)} fill="none" stroke="#17140f" strokeWidth={6} />
      <polyline points={wave(840)} fill="none" stroke="#c4271c" strokeWidth={5} strokeDasharray="16 10" />
      <text x={60} y={244} fontSize={30} fontWeight={700}>
        獲利 E
      </text>
      <text x={60} y={452} fontSize={30} fontWeight={700} fill="#c4271c">
        股價 P
      </text>

      <line x1={840} x2={840} y1={92} y2={34} stroke="#c4271c" strokeWidth={2} />
      <line x1={1060} x2={1060} y1={92} y2={34} stroke="#17140f" strokeWidth={2} />
      <line x1={840} x2={1060} y1={46} y2={46} stroke="#c4271c" strokeWidth={3} />
      <text x={950} y={30} textAnchor="middle" fontSize={26} fill="#c4271c" fontWeight={700}>
        股價比獲利早一步
      </text>

      <circle cx={560} cy={waveY(560, 1060)} r={11} fill="#17140f" />
      <line x1={560} x2={600} y1={waveY(560, 1060)} y2={404} stroke="#17140f" strokeWidth={1.5} />
      <text x={608} y={414} fontSize={28}>
        景氣上行：合約價漲，獲利暴增
      </text>

      <circle cx={1060} cy={waveY(1060, 1060)} r={11} fill="#17140f" />
      <text x={1110} y={74} fontSize={28}>
        獲利創高：本益比看起來很低
      </text>

      <circle cx={1380} cy={waveY(1380, 1060)} r={11} fill="#17140f" />
      <text x={1350} y={150} fontSize={28}>
        循環反轉：E 下修，
      </text>
      <text x={1350} y={188} fontSize={28}>
        本益比反而變高
      </text>
    </svg>
    <p style={{ margin: '34px 0 0', fontSize: 32, lineHeight: 1.6 }}>
      公司自己的說明：年增 719.61% 是低基期加上換約，不代表能一直這樣成長。
    </p>
    <p style={{ ...serif, margin: '26px 0 0', fontSize: 42, lineHeight: 1.4 }}>
      循環股的低本益比，常常出現在景氣高點。
    </p>
  </Paper>
);

// ---------- 16 融資槓桿 ----------

const U = 4.6; // 1 元 = 4.6px
const BASE_Y = 520;

const MarginBar = ({
  x,
  price,
  equity,
  label,
  ratio,
  hit,
}: {
  x: number;
  price: number;
  equity: string;
  label: string;
  ratio: string;
  hit?: boolean;
}) => (
  <g>
    <rect x={x} y={BASE_Y - 60 * U} width={170} height={60 * U} fill="#d9d1c0" />
    <rect x={x} y={BASE_Y - price * U} width={170} height={(price - 60) * U} fill="#c4271c" />
    <text x={x + 85} y={BASE_Y - 30 * U + 10} textAnchor="middle" fontSize={26} fill={MUTED}>
      借款 60
    </text>
    <text x={x + 85} y={BASE_Y - ((price + 60) / 2) * U + 10} textAnchor="middle" fontSize={26} fill="#f2eee4" fontWeight={700}>
      本金 {equity}
    </text>
    <text x={x + 85} y={BASE_Y - price * U - 16} textAnchor="middle" fontSize={30} fontWeight={700} fontFamily={NUM}>
      {price} 元
    </text>
    <text x={x + 85} y={BASE_Y + 40} textAnchor="middle" fontSize={26} fill={MUTED}>
      {label}
    </text>
    <text
      x={x + 85}
      y={BASE_Y + 78}
      textAnchor="middle"
      fontSize={28}
      fontWeight={700}
      fontFamily={NUM}
      fill={hit ? '#c4271c' : '#17140f'}
    >
      維持率 {ratio}
    </text>
  </g>
);

const Margin: Page = () => (
  <Paper
    section="三、風險藏在哪"
    source="我們沒拿到南亞科每日融資餘額。理財周刊（8/20）：7 月大盤融資維持率由 201% 降到 156%，南亞科融資使用率 10.62%，槓桿多半已在 7 月洗過一輪；屬媒體評論，只當旁證。"
  >
    <Title>借六成買股票，跌 22% 就要補錢</Title>
    <div style={{ display: 'flex', gap: 40, marginTop: 30 }}>
      <svg width={960} height={620} viewBox="0 0 960 620" style={{ display: 'block' }}>
        <line x1={20} x2={820} y1={BASE_Y} y2={BASE_Y} stroke="#17140f" strokeWidth={3} />
        <line
          x1={20}
          x2={816}
          y1={BASE_Y - 78 * U}
          y2={BASE_Y - 78 * U}
          stroke="#c4271c"
          strokeWidth={2}
          strokeDasharray="10 8"
        />
        <text x={826} y={BASE_Y - 78 * U - 10} fontSize={24} fill="#c4271c" fontWeight={700}>
          追繳線
        </text>
        <text x={826} y={BASE_Y - 78 * U + 26} fontSize={24} fill="#c4271c">
          股價 78
        </text>
        <MarginBar x={60} price={100} equity="40" label="買進" ratio="166.7%" />
        <MarginBar x={350} price={90} equity="30" label="跌 10%" ratio="150%" />
        <MarginBar x={640} price={78} equity="18" label="跌 22%" ratio="130%" hit />
      </svg>
      <div style={{ flex: 1, paddingTop: 30 }}>
        <div style={{ fontSize: 30, color: MUTED }}>股價</div>
        <div style={{ ...num, fontSize: 120, fontWeight: 700, lineHeight: 1.05, color: DOWN }}>−22%</div>
        <div style={{ ...num, fontSize: 60, color: MUTED, margin: '10px 0' }}>↓</div>
        <div style={{ fontSize: 30, color: MUTED }}>你的本金</div>
        <div style={{ ...num, fontSize: 150, fontWeight: 700, lineHeight: 1.05, color: DOWN }}>−55%</div>
        <p style={{ margin: '34px 0 0', fontSize: 28, lineHeight: 1.6, color: MUTED }}>
          維持率＝股票市值 ÷ 借款
          <br />
          60 × 130%＝78，跌到 78 元就被追繳
        </p>
      </div>
    </div>
  </Paper>
);

// ---------- 17 行為偏誤 ----------

const Moment = ({
  stage,
  voice,
  bias,
  who,
  children,
}: {
  stage: string;
  voice: string;
  bias: string;
  who: string;
  children: ReactNode;
}) => (
  <div style={{ paddingRight: 24 }}>
    <div style={{ fontSize: 28, color: MUTED, letterSpacing: '0.08em' }}>{stage}</div>
    <div style={{ ...serif, fontSize: 52, lineHeight: 1.3, marginTop: 14 }}>{voice}</div>
    <div style={{ marginTop: 40, borderTop: '3px solid currentColor', paddingTop: 20 }}>
      <div style={{ fontSize: 32, fontWeight: 700, color: UP }}>{bias}</div>
      <div style={{ fontSize: 24, color: MUTED, marginTop: 6, lineHeight: 1.5 }}>{who}</div>
      <p style={{ margin: '16px 0 0', fontSize: 30, lineHeight: 1.6 }}>{children}</p>
    </div>
  </div>
);

const Behavior: Page = () => (
  <Paper
    section="三、風險藏在哪"
  >
    <Title>看到漲停才進場，跌了又捨不得賣</Title>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 56, marginTop: 64 }}>
      <Moment stage="看到新聞" voice="「大家都在買」" bias="從眾、資訊串流" who="Bikhchandani 等（1992）">
        看別人買就跟，把自己手上的資訊放一邊。漲停加上新聞天天報，就怕錯過。
      </Moment>
      <Moment stage="按下買進" voice="「這個我懂」" bias="過度自信" who="Barber & Odean（2000）；Barber 等（2009）">
        交易越頻繁，績效越差。2009 年那篇用的就是台灣證交所的資料。
      </Moment>
      <Moment
        stage="被套住之後"
        voice="「等回本再賣」"
        bias="損失趨避、處置效應"
        who="Kahneman & Tversky（1979）；Shefrin & Statman（1985）"
      >
        賠錢的痛大約是賺錢快樂的 2 倍。賺的太早賣，賠的一直抱。
      </Moment>
    </div>
  </Paper>
);

// ---------- 18 誘因鏈 ----------

const Actor = ({
  who,
  did,
  got,
  end,
}: {
  who: string;
  did: string;
  got: string;
  end?: boolean;
}) => (
  <div
    style={{
      width: 330,
      padding: '30px 30px 34px',
      border: '3px solid var(--osd-text)',
      background: end ? 'var(--osd-text)' : undefined,
      color: end ? 'var(--osd-bg)' : undefined,
    }}
  >
    <div style={{ ...serif, fontSize: 52, lineHeight: 1.2 }}>{who}</div>
    <p style={{ margin: '22px 0 0', fontSize: 30, lineHeight: 1.55, minHeight: 94 }}>{did}</p>
    <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${end ? MUTED_ON_DARK : RULE}` }}>
      <div style={{ fontSize: 22, color: end ? MUTED_ON_DARK : MUTED, letterSpacing: '0.1em' }}>得到</div>
      <div style={{ fontSize: 30, fontWeight: 700, marginTop: 4, color: end ? UP_ON_DARK : UP }}>{got}</div>
    </div>
  </div>
);

const Incentives: Page = () => (
  <Paper section="三、風險藏在哪">
    <Title>沒有人說謊，好消息還是一路被放大</Title>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 70 }}>
      <Actor who="公司" did="公布創高營收" got="股價、募資更順" />
      <ChainArrow />
      <Actor who="券商" did="目標價喊到 580 元" got="交易量、客戶關係" />
      <ChainArrow />
      <Actor who="媒體" did="「創高」「漲停」下標題" got="點擊率" />
      <ChainArrow />
      <Actor who="散戶" did="看到標題才進場" got="用全價買進" end />
    </div>
    <p style={{ ...serif, margin: '72px 0 0', fontSize: 38, lineHeight: 1.5, maxWidth: 1560 }}>
      Fischer Black（1986）把這叫做「雜訊」：很多人當成資訊在交易的東西，其實早就反映在價格裡了。
    </p>
  </Paper>
);

// ---------- 19 回到開場那個人 ----------

const DayCell = ({ date, price, pct, up }: { date: string; price: string; pct: string; up?: boolean }) => (
  <div style={{ padding: '26px 0 30px', borderTop: `3px solid ${MUTED_ON_DARK}` }}>
    <div style={{ ...num, fontSize: 28, color: MUTED_ON_DARK }}>{date}</div>
    <div style={{ ...num, fontSize: 92, fontWeight: 700, lineHeight: 1.15, marginTop: 6 }}>{price}</div>
    <div style={{ ...num, fontSize: 52, fontWeight: 700, color: up ? UP_ON_DARK : DOWN_ON_DARK }}>{pct}</div>
  </div>
);

const BackToBuyer: Page = () => (
  <Dark>
    <div style={{ position: 'absolute', left: PAD_X, right: PAD_X, top: 128 }}>
      <div style={{ fontSize: 28, letterSpacing: '0.16em', color: UP_ON_DARK }}>四、回頭驗證</div>
      <h2 style={{ ...serif, margin: '24px 0 0', fontSize: 72, lineHeight: 1.25 }}>回到 8/05 開盤買進的那個人</h2>
      <p style={{ margin: '64px 0 20px', fontSize: 30, color: MUTED_ON_DARK }}>
        買進價 469 元，之後每天收盤跟買進價比：
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 36 }}>
        <DayCell date="8/05" price="445" pct="−5.1%" />
        <DayCell date="8/06" price="459" pct="−2.1%" />
        <DayCell date="8/07" price="457" pct="−2.6%" />
        <DayCell date="8/10" price="502" pct="+7.0%" up />
        <DayCell date="8/11" price="489" pct="+4.3%" up />
      </div>
      <p style={{ margin: '56px 0 0', fontSize: 36, lineHeight: 1.6, maxWidth: 1600 }}>
        法人沒有倒貨給他，三個交易日後他還賺 7%。但他付的是全價：好消息早就算在 469 元裡，他後來賺到的，是記憶體行情還沒結束。
      </p>
      <p style={{ ...serif, margin: '40px 0 0', fontSize: 44, lineHeight: 1.4, color: UP_ON_DARK }}>
        換一個月份、換一檔股票，同樣的買法可能就是另一個結局。
      </p>
    </div>
  </Dark>
);

// ---------- 20 回頭看假設 ----------

const Verdict = ({
  claim,
  stamp,
  tone,
  strike,
  evidence,
  grade,
}: {
  claim: string;
  stamp: string;
  tone: 'ok' | 'no' | 'weak';
  strike?: 'solid' | 'dashed';
  evidence: ReactNode;
  grade: string;
}) => {
  const color = tone === 'ok' ? '#17140f' : tone === 'no' ? '#c4271c' : '#8a6a1f';
  return (
    <div style={{ position: 'relative' }}>
      <ClaimBox>{claim}</ClaimBox>
      <Steps>
        <Step duration={240}>
          {strike && (
            <div
              style={{
                position: 'absolute',
                left: 35,
                width: claim.length * 50 + 16,
                top: 62,
                borderTop: `7px ${strike} #c4271c`,
              }}
            />
          )}
          <div
            style={{
              display: 'inline-block',
              marginTop: 44,
              padding: '6px 20px',
              border: `3px solid ${color}`,
              color,
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            {stamp}
          </div>
          <p style={{ margin: '24px 0 0', fontSize: 32, lineHeight: 1.6 }}>{evidence}</p>
          <div style={{ marginTop: 14, fontSize: 26, color: MUTED }}>{grade}</div>
        </Step>
      </Steps>
    </div>
  );
};

const Verdicts: Page = () => (
  <Paper section="四、回頭驗證" source="證據強弱是我們自己的判斷：價格與證交所資料算「強」，只有媒體旁證或推論算「弱」。">
    <Title>回頭看我們的假設：三段只站得住一段</Title>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 56, marginTop: 84 }}>
      <Verdict
        claim="散戶追利多"
        stamp="成立"
        tone="ok"
        evidence="公告前已漲 32.9%；8/05 追開盤，當天 −5.1%。"
        grade="價格資料｜證據強"
      />
      <Verdict
        claim="法人趁機倒貨"
        stamp="資料不支持"
        tone="no"
        strike="solid"
        evidence="8/05 三大法人仍買超 8,149 張；8/10 外資再買 30,510 張。"
        grade="證交所籌碼｜不成立"
      />
      <Verdict
        claim="散戶被套牢"
        stamp="證據偏弱"
        tone="weak"
        strike="dashed"
        evidence="三個交易日後回到 +7.0%。沒有個股融資餘額，融資使用率只有 10.62%。"
        grade="價格＋媒體旁證｜偏弱"
      />
    </div>
    <p
      style={{
        margin: '72px 0 0',
        paddingTop: 22,
        borderTop: '1px solid currentColor',
        fontSize: 28,
        lineHeight: 1.6,
        color: MUTED,
        maxWidth: 1640,
      }}
    >
      其他發現：隔天法人買盤剩 31%（中強）｜南亞科隔天輸大盤 0.82%（中）｜華邦電贏大盤 8.2%，含族群效應（中）
    </p>
  </Paper>
);

// ---------- 21 下單前四個問題 ----------

const Ask = ({ n, q, ex }: { n: string; q: string; ex: string }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '100px 760px 1fr',
      alignItems: 'baseline',
      padding: '26px 0',
      borderTop: '1px solid currentColor',
    }}
  >
    <div style={{ ...serif, fontSize: 64, lineHeight: 1, color: UP }}>{n}</div>
    <div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.4 }}>{q}</div>
    <div style={{ fontSize: 30, lineHeight: 1.5, color: MUTED }}>{ex}</div>
  </div>
);

const FourQuestions: Page = () => (
  <Paper section="四、回頭驗證">
    <Title>下次看到利多新聞，下單前先問四件事</Title>
    <div style={{ marginTop: 56, borderBottom: '1px solid currentColor' }}>
      <Ask n="1" q="公告前，股價已經漲了多少？" ex="南亞科這次：7/30 到 8/04 漲了 32.9%" />
      <Ask n="2" q="公告隔天，法人還在買嗎？" ex="南亞科這次：買超剩三成，自營商轉賣" />
      <Ask n="3" q="現在是不是景氣循環的高點？" ex="南亞科這次：年增 720% 來自低基期加換約" />
      <Ask n="4" q="如果跌 22%，我撐得住嗎？" ex="融資六成，跌 22% 就碰到追繳線" />
    </div>
    <p style={{ ...serif, margin: '56px 0 0', fontSize: 44, lineHeight: 1.4 }}>
      不要用大家都知道的消息，去賭大家還不知道的結果。
    </p>
  </Paper>
);

// ---------- 22 限制與提問 ----------

const Limits: Page = () => (
  <Paper section="四、回頭驗證">
    <Title>這份報告回答不了的事</Title>
    <div style={{ display: 'flex', gap: 80, marginTop: 64 }}>
      <ul style={{ margin: 0, paddingLeft: 36, width: 960, fontSize: 32, lineHeight: 1.6 }}>
        <li style={{ marginBottom: 26 }}>只看了 3 檔股票、1 個月份，是個案，不能推到整個市場。</li>
        <li style={{ marginBottom: 26 }}>沒有分析師共識預期，算不出真正的「意外」有多大。</li>
        <li style={{ marginBottom: 26 }}>沒有南亞科每天的融資餘額，「融資被套」只能講機制。</li>
        <li>兩檔記憶體股反應相反，分不開營收驚喜和族群行情。</li>
      </ul>
      <div style={{ flex: 1, background: 'var(--osd-text)', color: 'var(--osd-bg)', padding: '36px 40px' }}>
        <div style={{ fontSize: 26, letterSpacing: '0.14em', color: UP_ON_DARK }}>想問大家</div>
        <p style={{ ...serif, margin: '20px 0 0', fontSize: 40, lineHeight: 1.5 }}>
          月營收在盤後公布，法人籌碼隔天才公布。這樣的揭露時間，是不是讓散戶永遠慢一步？
        </p>
      </div>
    </div>
  </Paper>
);

// ---------- 23 結尾 ----------

const Close: Page = () => (
  <Dark>
    <div style={{ position: 'absolute', left: PAD_X, right: PAD_X, top: 230 }}>
      <h2 style={{ ...serif, margin: 0, fontSize: 76, lineHeight: 1.45 }}>
        營收回答的是：這家公司好不好。
        <br />
        股價回答的是：<span style={{ color: UP_ON_DARK }}>這個價錢，現在還划不划算。</span>
      </h2>
      <p style={{ margin: '72px 0 0', fontSize: 38, lineHeight: 1.6, color: MUTED_ON_DARK }}>
        下次看到好消息，先問自己：這件事，我是第幾個知道的？
      </p>
    </div>
    <div style={{ position: 'absolute', left: PAD_X, bottom: 110, fontSize: 32, letterSpacing: '0.2em' }}>
      謝謝聆聽　歡迎提問
    </div>
  </Dark>
);

// ---------- 24–25 參考資料 ----------

const Ref = ({ children }: { children: ReactNode }) => (
  <p style={{ margin: '0 0 22px', paddingLeft: 56, textIndent: -56, fontSize: 27, lineHeight: 1.5 }}>{children}</p>
);

const RefGroup = ({ children }: { children: ReactNode }) => (
  <p style={{ margin: '0 0 14px', fontSize: 24, letterSpacing: '0.12em', color: MUTED }}>{children}</p>
);

const Refs1: Page = () => (
  <Paper section="參考資料">
    <Title size={56}>參考資料（依發布日期排序）</Title>
    <div style={{ marginTop: 44 }}>
      <RefGroup>新聞與營收</RefGroup>
      <Ref>
        楊伶雯（2026年8月4日）。南亞科營收/7月438億元 月增49.27%、年增719.61%。經濟日報。
        money.udn.com/money/story/5710/9670115
      </Ref>
      <Ref>
        張庭維（2026年8月5日）。南亞科業績超好，股價卻開高走低？專家曝「反指標」玄學：股東嚇到出場。風傳媒。
        storm.mg/article/11154284
      </Ref>
      <Ref>
        鉅亨網新聞中心（2026年8月5日）。營收速報 - 鴻海(2317)7月營收9,465.13億元年增率高達54.19％。鉅亨網。
        news.cnyes.com/news/id/6560727
      </Ref>
      <Ref>
        蕭君暉（2026年8月6日）。鴻海7月營收衝上9,465億新高！年增54.19% 本月叩關兆元。聯合新聞網。
        udn.com/news/story/7251/9673476
      </Ref>
      <Ref>
        鉅亨網新聞中心（2026年8月6日）。〈台股盤前要聞〉外資第三大買超 股匯雙漲、鴻海月營收逼近兆元、南亞科加碼資本支出。鉅亨網。
        news.cnyes.com/news/id/6561485
      </Ref>
    </div>
  </Paper>
);

const Refs2: Page = () => (
  <Paper section="參考資料">
    <Title size={56}>參考資料（續）</Title>
    <div style={{ marginTop: 44 }}>
      <RefGroup>新聞與營收（續）</RefGroup>
      <Ref>
        江明晏（2026年8月6日）。台股收跌214點　權值股漲跌互見、雙萬金再現。中央社。cna.com.tw/news/afe/202608060149
      </Ref>
      <Ref>
        魏鑫陽（2026年8月10日）。台積電7月營收4675億元再創新高！連3月刷新紀錄，第三季再創高期待升溫。風傳媒。
        storm.mg/article/11155290
      </Ref>
      <Ref>
        蔡武穆（2026年8月20日）。融資浮額洗乾淨了？500億元新錢進台股　緯創、南亞科籌碼出現變化。理財周刊，經濟日報轉載。
        money.udn.com/money/story/12040/9703887
      </Ref>
      <Ref>
        股市爆料同學會（2026年11月17日）。股價往往提前反應利益，這種定價邏輯如何影響 EPS 公布前的走勢？CMoney。
        cmoney.tw/forum/readmo/e88662eb-5050-4e8f-96cf-74f89f9aa954
      </Ref>
      <div style={{ marginTop: 34, paddingTop: 26, borderTop: '1px solid currentColor' }}>
        <RefGroup>價格與籌碼（資料期間 2026/07/01–2026/08/11）</RefGroup>
        <Ref>臺灣證券交易所（無日期）。三大法人買賣超日報。twse.com.tw/zh/trading/foreign/t86.html</Ref>
        <Ref>Goodinfo! 台灣股市資訊網（無日期）。法人買賣張數表。goodinfo.tw/tw/ShowBuySaleChart.asp</Ref>
        <Ref>其他參考網站：優分析、股感。</Ref>
      </div>
    </div>
  </Paper>
);

export const meta: SlideMeta = {
  title: '好消息見報之後，誰在買、誰在賣？',
  createdAt: '2026-12-05T14:49:28.459Z',
};

export default [
  Cover,
  Hook,
  Hypothesis,
  NewsNumbers,
  PricePath,
  Surprise,
  Compare,
  WhoKnew,
  Timeline,
  Models,
  Matrix,
  NanyaChips,
  OtherChips,
  WhereRisk,
  Cycle,
  Margin,
  Behavior,
  Incentives,
  BackToBuyer,
  Verdicts,
  FourQuestions,
  Limits,
  Close,
  Refs1,
  Refs2,
] satisfies Page[];

// @notes-begin (generated from humanize/speech-script.md by humanize/plan.py)
export const notes: (string | undefined)[] = [
  `〔開場（第 1–3 頁，約 3 分鐘）〕
大家好，我們是第 8 組。今天的題目是「好消息見報之後，誰在買、誰在賣？」我們用 2026 年 7 月的營收公告當個案，看南亞科、華邦電、台積電這三檔股票，在公告前後股價和法人籌碼怎麼變化。`,
  `先請大家想像一個情境。2026 年 8 月 5 日，星期三，早上九點開盤。前一天晚上你看到新聞：南亞科 7 月營收年增 719.61%，股價當天漲停。
這麼好的消息，你決定開盤就買，買在 469 元。結果呢？當天收盤 445 元，一天就虧了 5.1%。
（停頓一下）
所以問題來了：是法人把股票倒給你，還是你只是來晚了？`,
  `我們一開始以為答案很簡單：散戶追利多，法人趁機倒貨，最後散戶被套牢。這其實也是我們原本的報告題目。
為了驗證，我們查了這三檔股票從 7 月 30 日到 8 月 11 日的股價，還有證交所每天公布的三大法人買賣超。南亞科是主角，因為它營收爆量；華邦電是對照組，同樣是記憶體股；台積電是另一個對照，營收穩定的大型股。
結果查完之後，我們發現有兩段跟我們想的不一樣。接下來分四個部分跟大家報告。
為什麼我們覺得這個題目值得做？因為每個月十號前後，上市櫃公司都會公布月營收，「營收創新高」「年增幾百趴」這種標題幾乎天天看得到。很多人買股票的理由，就是看到這樣一則新聞。所以我們想知道：看到新聞才進場，到底是搭上車，還是當了別人的下車點？
接下來的順序是：第一，新聞出來之前，股價已經做了什麼；第二，到底是誰先知道；第三，如果不是法人倒貨，風險藏在哪裡；最後，我們回頭驗證一開始的假設，並給大家幾個實用的提醒。`,
  `〔一、新聞出來之前（第 4–7 頁，約 4 分鐘）〕
先看 8 月 4 日的新聞本身。南亞科 7 月營收 438.68 億元，跟去年 7 月比成長 719.61%，跟 6 月比也多了 49.27%。1 到 7 月累計 1,755 億元，年增 660.87%。
公司自己的說明是：這個月大增，主要來自合約換約，新合約 7 月 7 日生效。另外有美系外資預估 DDR4 第三季合約價會漲 30%，喊出目標價 580 元。`,
  `可是請看這張圖。在新聞出來之前，股價已經先漲了。7 月 30 日當日低點是 328 元，到 8 月 4 日公告當天漲停收在 436 元，公告前就已經漲了 32.9%。
公告隔天，開盤 469、收盤 445。之後 8 月 6 日 459、8 月 7 日 457，8 月 10 日又漲停到 502， 8 月 11 日收在 489。從公告後算到 8 月 11 日，又再漲了 12.2%。`,
  `為什麼會這樣？因為股價在意的，不是公司有多好，而是「比大家猜的好多少」。股價反應，大約等於實際公布的數字，減掉大家原本的預期。
Fama 在 1970 年提出效率市場：公開資訊會很快反映到價格上，只有「意外」的那一塊，才能再推動股價。Ball 和 Brown 在 1968 年也發現，盈餘公布之前，股價早就反映了大半。
所以 8 月 4 日的公告，比較像是對答案：大家早就猜到 7 月會很好看。
打個比方。假設班上公認的學霸這次考了 95 分，大家會驚訝嗎？不會，因為大家本來就猜他會考 95。但如果平常考 60 分的同學考了 95，全班都會嚇一跳。股價也是這樣，它反應的不是分數本身，而是「跟大家猜的差多少」。南亞科 7 月的成績單很亮眼，但如果市場早就猜到了，公布那天能推動股價的空間就不大。`,
  `再拿對照組來比。華邦電公告前同樣漲了 38%，台積電反而小跌 2.27%。
關鍵是公告隔天贏大盤多少。南亞科隔天漲 2.06%，但大盤漲 2.88%，等於輸大盤 0.82%。華邦電隔天大漲 9.79%，大盤只漲 1.59%，贏了 8.2%。台積電則幾乎跟大盤一樣，只多 0.2%。
預期差說得通南亞科，但說不通華邦電。華邦電的隔天剛好是 8 月 10 日，那天記憶體股一起漲，所以我們分不出這 8% 裡，多少是營收驚喜、多少是族群行情。這一點我們先誠實講出來。
這裡補充一下「贏大盤多少」怎麼算。我們用的是很簡單的相減：個股當天的漲跌幅，減掉大盤當天的漲跌幅。這樣做是為了把「那天整個市場都在漲」的部分扣掉，比較能看出公告本身帶來多少額外的反應。`,
  `〔二、誰先知道（第 8–13 頁，約 6 分鐘）〕
股價比新聞早了 33%。那，是誰比新聞早？`,
  `我們把時間軸攤開，發現同一個消息，有四種人在不同時間知道。
第一是公司。7 月 7 日新合約生效，7 月營收會跳多少，公司最早有數。第二是法人。從 7 月 30 日到 8 月 4 日，法人透過產業調查、供應鏈訪查，股價先漲了 32.9%，8 月 4 日當天法人還買超 26,361 張。第三是券商分析師，8 月 4 日前後預估合約價漲 30%、喊出目標價 580 元。最後才是散戶，8 月 5 日早上九點看到新聞，開盤 469 元買進。
（語氣放慢，強調） 這裡要特別說明：「法人比新聞早知道」是我們從時間差推出來的，不是直接證據。股價先漲，也可能只是記憶體族群在漲。而且內部人依法不能拿未公開消息交易。
但不管原因是哪一個，對 8 月 5 日早上才看到新聞的散戶來說，結果是一樣的：當他知道的時候，前面已經有三批人比他早一步，價格也已經被墊高了。`,
  `這條時間線，剛好對上三個賽局模型。
公告前是 Kyle 在 1985 年提出的「知情交易」：知道比較多的人，會把單拆小，混在一般買賣裡慢慢買，價格就被一路墊高。對應到南亞科，就是新聞出來前股價先漲 32.9%。
公告時是「訊號與廉價溝通」，來自 Spence 1973 和 Crawford 與 Sobel 1982。營收要經過會計查核，是有成本的訊號；但目標價、樂觀說法幾乎沒成本，不一定可信。所以 438.68 億是查得到的事實，580 元只是一個看法。
公告後是 Akerlof 1970 的「逆選擇」：買方分不清好壞，只好照平均價付錢。散戶看不出 469 元裡已經算進多少預期，只能照單全收。
Grossman 和 Stiglitz 在 1980 年也說過：取得資訊要花錢，所以價格不可能完全反映資訊，先做功課的人才賺得到。
把這三個模型串起來看：公告前，資訊被少數人慢慢交易進價格；公告時，事實和看法混在一起放出來；公告後，資訊最少的人只能照市場價格買單。這也是為什麼我們說，散戶的問題不一定是被騙，而是位置在時間線的最後面。`,
  `我們再用一個簡單的賽局，看看散戶為什麼吃虧。散戶可以選擇追價或觀望，法人可以選擇續抱或出貨。（數字是示意，單位是相對報酬 %）
如果散戶追價、法人續抱，散戶賺 3；但如果散戶追價、法人出貨，散戶虧 5，這個 −5 就是參考南亞科 8 月 5 日開盤追價的當天報酬。散戶觀望的話，不管法人怎麼做都是 0。
問題是，法人怎麼選，散戶要等隔天籌碼公布才知道。所以追價的結果是 +3 還是 −5，全看法人那一欄。算一下，法人續抱的機率要超過 5/8，追價的期望值才會大於 0。
而且這個賽局沒有穩定解：散戶追，法人就想出貨；法人出貨，散戶就不該追；散戶不追，法人又寧願續抱。
5/8 是多少？大約 62.5%。換句話說，散戶要有超過六成的把握確定法人隔天不會賣，追價才划算。可是在下單的那一刻，散戶根本看不到法人的牌，這個把握是從哪裡來的？大多數時候，只是因為新聞標題讓人覺得很安心。`,
  `那實際上法人有沒有出貨？我們看證交所的資料：沒有。8 月 5 日法人還在買，只是買得少了。
三大法人合計，8 月 4 日公告日買超 26,361 張，8 月 5 日買超 8,149 張，只剩前一天的 31%。8 月 10 日股價漲停，買超 32,226 張；8 月 11 日也買超 15,315 張。
把 8 月 5 日拆開看：外資買超 7,255 張，投信買超 3,917 張，只有自營商賣超 3,023 張。到了 8 月 10 日，外資又買超 30,510 張，股價漲停。
所以 8 月 5 日那天，賣給散戶的主要不是外資、也不是投信，三大法人裡只有自營商是賣超。另外要注意，8 月 5 日外資在全市場買超約 903 億元，是史上第三大，那天整體資金面其實是偏多的。換句話說，那天收黑不是因為法人大舉出貨，而是買盤沒有前一天那麼積極，追開盤的人剛好買在當天的高點附近。`,
  `對照組又是另一個故事。華邦電在 8 月 7 日星期五盤後公告，當天外資賣超 4.3 萬張，接下來兩天又買回大約 5.7 萬張。台積電在 8 月 10 日公告，外資買超的張數很少，但台積電一張 2,395 元，8 月 11 日的買超金額大約 84 億元，股價卻只動了 0.63%。
我們的解讀是：台積電被太多人盯著，7 月營收很難讓人意外。
把三檔放在一起比較就很清楚：南亞科是公告前先買、公告後買得少；華邦電是公告當天先賣、隔兩天買回；台積電是公告前後都很平靜。同樣是好消息，法人的反應卻完全不同，這也提醒我們，不能只看一則新聞，就推論「法人一定會怎麼做」。`,
  `〔三、風險藏在哪（第 14–18 頁，約 4 分鐘）〕
既然沒有人倒貨，那追高的風險到底藏在哪？我們找到三個地方：景氣循環、槓桿，還有自己的腦袋。`,
  `第一，景氣循環。年增 720%，有一大半是因為去年太差。公司自己也說，這是低基期加上換約，不代表會一直這樣成長。
看這張示意圖：股價通常比獲利早一步。獲利創高的時候，本益比看起來很低；但等循環反轉、獲利下修，本益比反而變高。所以循環股的低本益比，常常出現在景氣的高點。
這對散戶特別危險。因為我們通常是在新聞上看到「獲利大增、本益比很低」的時候才覺得便宜，但對循環股來說，那可能正是股價最接近高點的時候。等到報紙開始寫獲利衰退，股價往往早就跌了一段。`,
  `第二，槓桿。假設你借六成買股票：100 元的股票，自己出 40、借 60，維持率是 166.7%。跌到 90 元，維持率剩 150%。跌到 78 元，也就是跌 22%，維持率掉到 130%，就會被追繳。
股價跌 22%，你的本金卻少了 55%。
為什麼會差這麼多？因為借來的 60 元不會跟著你一起虧。股價從 100 跌到 78，少了 22 元，這 22 元全部從你自己的 40 元本金裡扣，剩下 18 元，等於本金少了一半以上。槓桿在漲的時候放大獲利，在跌的時候一樣會放大虧損，而且還可能在你最不想賣的時候，被迫補錢或斷頭。
補充一下背景：7 月大盤融資維持率從 201% 降到 156%，南亞科的融資使用率是 10.62%，代表槓桿多半已經在 7 月洗過一輪。不過我們沒拿到南亞科每天的融資餘額，這部分只能當旁證。`,
  `第三，自己的腦袋。看到漲停才進場，跌了又捨不得賣，這背後有三種心理偏誤。
看到新聞，想說「大家都在買」，這是從眾和資訊串流，Bikhchandani 等人 1992 年提出：看別人買就跟，把自己手上的資訊放一邊。
按下買進時，覺得「這個我懂」，這是過度自信。Barber 和 Odean 發現交易越頻繁、績效越差，2009 年那篇用的就是台灣證交所的資料。
被套住之後說「等回本再賣」，這是損失趨避和處置效應。Kahneman 和 Tversky 指出，賠錢的痛大約是賺錢快樂的兩倍，所以人會賺的太早賣、賠的一直抱。
把這三個偏誤放回開場那位 469 元買進的人身上：他看到新聞和漲停，覺得大家都在買；他相信自己看懂了營收數字；當天收在 445 元，他很可能會告訴自己，等回到 469 再說。這三步，幾乎每個投資人都走過。`,
  `最後，沒有人說謊，但好消息還是一路被放大。公司公布創高營收，得到股價和募資順利；券商喊出 580 元目標價，得到交易量和客戶關係；媒體下「創高」「漲停」的標題，得到點擊率；最後散戶看到標題才進場，用全價買進。
Fischer Black 在 1986 年把這叫做「雜訊」：很多人當成資訊在交易的東西，其實早就反映在價格裡了。
整條鏈上的每個人都說了實話，也都各自得到好處，但訊息傳到最後一棒的時候，已經從「7 月營收很好」被放大成「現在不買就來不及」。真正需要冷靜判斷的，是站在最後一棒的人。`,
  `〔四、回頭驗證與結論（第 19–23 頁，約 3 分鐘）〕
回到開場那個 8 月 5 日開盤買進的人。買進價 469 元，之後每天收盤：8 月 5 日 445，−5.1%； 8 月 6 日 459，−2.1%；8 月 7 日 457，−2.6%；8 月 10 日 502，+7.0%；8 月 11 日 489，+4.3%。
法人沒有倒貨給他，三個交易日後他還賺 7%。但他付的是全價：好消息早就算在 469 元裡。他後來賺到的，是記憶體行情還沒結束。
換一個月份、換一檔股票，同樣的買法可能就是另一個結局。
我們可以想像一下：如果 8 月 10 日記憶體族群沒有一起大漲，這位投資人很可能到 8 月 11 日都還在虧損。他最後賺錢，靠的不是當初的判斷，而是後面的運氣。`,
  `所以回頭看我們的三段假設，只站得住一段。
「散戶追利多」成立：公告前已漲 32.9%，8 月 5 日追開盤，當天 −5.1%，價格資料證據強。
「法人趁機倒貨」不成立：8 月 5 日三大法人仍買超 8,149 張，8 月 10 日外資再買 30,510 張，證交所籌碼資料不支持。
「散戶被套牢」證據偏弱：三個交易日後就回到 +7%。我們沒有個股融資餘額，只有融資使用率 10.62%，加上媒體旁證，所以證據偏弱。
老實說，做到這裡，我們原本的題目「法人倒貨、散戶套牢」被我們自己的資料推翻了一大半。但我們覺得這反而是這份報告最有收穫的地方：直覺上很合理的故事，不一定經得起資料檢驗。`,
  `那下次看到利多新聞，下單前可以先問四件事：
第一，公告前，股價已經漲了多少？南亞科這次從 7 月 30 日到 8 月 4 日漲了 32.9%。
第二，公告隔天，法人還在買嗎？南亞科這次是買超剩三成，自營商轉賣。
第三，現在是不是景氣循環的高點？南亞科這次的年增 720%，來自低基期加上換約。
第四，如果跌 22%，我撐得住嗎？融資六成的話，跌 22% 就會碰到追繳線。
一句話：不要用大家都知道的消息，去賭大家還不知道的結果。
這四個問題都不需要什麼內線消息，股價走勢、法人買賣超、公司說明、自己的資金狀況，全部都是公開、查得到的資料。差別只在於，你願不願意在按下買進之前，多花五分鐘去查。`,
  `當然，這份報告也有回答不了的事。我們只看了 3 檔股票、1 個月份，是個案，不能推到整個市場。我們沒有分析師的共識預期，算不出真正的「意外」有多大。沒有南亞科每天的融資餘額，「融資被套」只能講機制。另外兩檔記憶體股反應相反，我們分不開營收驚喜和族群行情。
最後想問大家一個問題：月營收在盤後公布，法人籌碼隔天才公布。這樣的揭露時間，是不是讓散戶永遠慢一步？
（可以停幾秒，讓台下思考）`,
  `總結一句話：營收回答的是，這家公司好不好；股價回答的是，這個價錢，現在還划不划算。
下次看到好消息，先問自己：這件事，我是第幾個知道的？
以上是第 8 組的報告，謝謝大家聆聽，歡迎提問。

〔附錄：問答準備，不用唸〕
為什麼選這三檔？ 南亞科營收爆量是主角；華邦電同為記憶體股，可以看族群效果；台積電營收穩定、關注度最高，看「預期很充分」的情況。
怎麼確定是法人先知道？ 我們沒有直接證據，是從時間差推論的。股價先漲也可能只是族群行情，內部人也依法不能用未公開消息交易。
賽局的數字從哪來？ 是示意數字，只有 −5 參考了南亞科 8 月 5 日開盤追價當天的 −5.1%。 5/8 是由 3q − 5(1 − q) > 0 算出來的。
超額報酬怎麼算？ 個股報酬減大盤報酬的簡單相減，大盤 8 月 5 日 +2.88%、8 月 10 日 +1.59%、8 月 11 日 +0.43%。
資料來源？ 價格與籌碼來自證交所三大法人買賣超日報（T86）與 Goodinfo；新聞來自經濟日報、鉅亨網、中央社等。`,
  undefined,
  undefined,
];
// @notes-end
