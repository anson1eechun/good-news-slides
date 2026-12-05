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

const Masthead = ({ section }: { section?: string }) => (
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
);

const Footer = ({ source }: { source?: ReactNode }) => (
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
);

const Paper = ({
  section,
  source,
  children,
}: {
  section?: string;
  source?: ReactNode;
  children: ReactNode;
}) => (
  <div style={{ ...fill, background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <Masthead section={section} />
    <div style={{ position: 'absolute', left: PAD_X, right: PAD_X, top: 150 }}>{children}</div>
    <Footer source={source} />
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
        style={{
          borderTop: '2px solid currentColor',
          paddingTop: 22,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 28,
          letterSpacing: '0.12em',
        }}
      >
        <span>經濟學 PBL</span>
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
      <div>第 ____ 組　　系別 ____________　　報告日期 ______ / ____ / ____</div>
      <div>成員（學號 姓名）________________________________________________</div>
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
  <Paper section="一、新聞出來之前" source="Fama (1970)；Ball & Brown (1968)。完整書目見最後兩頁。">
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
    >
      先講清楚：「法人比新聞早知道」是我們從時間差推出來的，不是直接證據；股價先漲，也可能只是記憶體報價在漲。內部人依法不能拿未公開消息交易。
    </div>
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
    source="Kyle (1985)；Spence (1973)；Crawford & Sobel (1982)；Akerlof (1970)；Grossman & Stiglitz (1980)"
  >
    <Title>三個賽局模型，剛好對上時間線的三段</Title>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 56 }}>
      <PhaseBar first>公告前</PhaseBar>
      <PhaseBar>公告時</PhaseBar>
      <PhaseBar>公告後</PhaseBar>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 64, marginTop: 40 }}>
      <Phase model="知情交易" who="Kyle (1985)" onCase="南亞科：新聞出來前，股價先漲 32.9%">
        知道比較多的人會拆小單，混在一般買賣裡慢慢買，價格就被一路墊高。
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
        營收要經會計查核，是有成本的訊號；目標價、樂觀說法幾乎沒成本，不一定可信。
      </Phase>
      <Phase model="逆選擇" who="Akerlof (1970)" onCase="散戶：8/05 開盤 469 元，照單全收">
        買方分不清好壞，只好照平均價付錢。散戶看不出 469 元裡已經算進多少預期。
      </Phase>
    </div>
    <p style={{ margin: '44px 0 0', fontSize: 28, lineHeight: 1.6, color: MUTED }}>
      補一句 Grossman & Stiglitz（1980）：取得資訊要花錢，價格不可能完全反映資訊，所以先做功課的人才賺得到。
    </p>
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
    source="Bikhchandani, Hirshleifer & Welch (1992)；Barber & Odean (2000)；Barber, Lee, Liu & Odean (2009)；Kahneman & Tversky (1979)；Shefrin & Statman (1985)"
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
  <Paper section="三、風險藏在哪" source="Black, F. (1986). Noise. The Journal of Finance, 41(3), 528–543.">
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
  <p style={{ margin: '0 0 18px', paddingLeft: 48, textIndent: -48, fontSize: 24, lineHeight: 1.5 }}>{children}</p>
);

const Refs1: Page = () => (
  <Paper section="參考資料">
    <Title size={56}>參考文獻（APA，依作者排序）</Title>
    <div style={{ marginTop: 44 }}>
      <Ref>
        Akerlof, G. A. (1970). The market for “lemons”: Quality uncertainty and the market mechanism.{' '}
        <i>The Quarterly Journal of Economics, 84</i>(3), 488–500.
      </Ref>
      <Ref>
        Ball, R., & Brown, P. (1968). An empirical evaluation of accounting income numbers.{' '}
        <i>Journal of Accounting Research, 6</i>(2), 159–178.
      </Ref>
      <Ref>
        Barber, B. M., & Odean, T. (2000). Trading is hazardous to your wealth. <i>The Journal of Finance, 55</i>(2), 773–806.
      </Ref>
      <Ref>
        Barber, B. M., Lee, Y.-T., Liu, Y.-J., & Odean, T. (2009). Just how much do individual investors lose by trading?{' '}
        <i>The Review of Financial Studies, 22</i>(2), 609–632.
      </Ref>
      <Ref>
        Bikhchandani, S., Hirshleifer, D., & Welch, I. (1992). A theory of fads, fashion, custom, and cultural change as
        informational cascades. <i>Journal of Political Economy, 100</i>(5), 992–1026.
      </Ref>
      <Ref>
        Black, F. (1986). Noise. <i>The Journal of Finance, 41</i>(3), 528–543.
      </Ref>
      <Ref>
        Crawford, V. P., & Sobel, J. (1982). Strategic information transmission. <i>Econometrica, 50</i>(6), 1431–1451.
      </Ref>
      <Ref>
        Fama, E. F. (1970). Efficient capital markets: A review of theory and empirical work.{' '}
        <i>The Journal of Finance, 25</i>(2), 383–417.
      </Ref>
    </div>
  </Paper>
);

const Refs2: Page = () => (
  <Paper section="參考資料">
    <Title size={56}>參考文獻（續）與資料來源</Title>
    <div style={{ marginTop: 44 }}>
      <Ref>
        Grossman, S. J., & Stiglitz, J. E. (1980). On the impossibility of informationally efficient markets.{' '}
        <i>The American Economic Review, 70</i>(3), 393–408.
      </Ref>
      <Ref>
        Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk.{' '}
        <i>Econometrica, 47</i>(2), 263–291.
      </Ref>
      <Ref>
        Kyle, A. S. (1985). Continuous auctions and insider trading. <i>Econometrica, 53</i>(6), 1315–1335.
      </Ref>
      <Ref>
        Shefrin, H., & Statman, M. (1985). The disposition to sell winners too early and ride losers too long.{' '}
        <i>The Journal of Finance, 40</i>(3), 777–790.
      </Ref>
      <Ref>
        Spence, M. (1973). Job market signaling. <i>The Quarterly Journal of Economics, 87</i>(3), 355–374.
      </Ref>
    </div>
    <div style={{ marginTop: 30, paddingTop: 24, borderTop: '1px solid currentColor', fontSize: 24, lineHeight: 1.6 }}>
      <p style={{ margin: 0 }}>
        <b>價格與籌碼（查詢日 2026/12/04）</b>　證交所三大法人買賣超日報 twse.com.tw/zh/trading/foreign/t86.html・Goodinfo! 台灣股市資訊網
        法人買賣張數表 goodinfo.tw/tw/ShowBuySaleChart.asp（資料期間 2026/07/01–2026/08/11）
      </p>
      <p style={{ margin: '16px 0 0' }}>
        <b>新聞與營收（查詢日 ____ / ____）</b>　風傳媒 storm.mg/article/11154284、11155290・經濟日報
        money.udn.com/money/story/5710/9670115、12040/9703887・中央社 cna.com.tw/news/afe/202608060149・鉅亨網
        news.cnyes.com/news/id/6560727、6561485・聯合新聞網 udn.com/news/story/7251/9673476・理財周刊・優分析・股感・CMoney
      </p>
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

// @notes-begin (generated from humanize/plan.py)
export const notes: (string | undefined)[] = [
  `大家好，我們是第＿組。今天的題目是：好消息見報之後，誰在買、誰在賣？
我們用 2026 年 7 月營收公告的三檔股票，南亞科、華邦電、台積電，看一則好消息從公司走到新聞、再走到散戶手上，中間發生了什麼事。（約 20 秒）`,
  `先請大家想像一個畫面。8 月 4 號，南亞科公布 7 月營收，年增 719.61%，股價當天漲停。
隔天早上你看到新聞，覺得這波不能錯過，開盤就買。（按一下）469 元。
（按一下）結果收盤 445 元，一天賠了 5.1%。
（按一下）
這時候你大概會想：是不是法人把股票倒給我了？還是我只是來晚了？這就是我們想回答的問題。（約 40 秒）`,
  `老實說，我們一開始以為答案很簡單：散戶追利多，法人趁機倒貨，散戶被套牢。這三段就是我們原本的報告題目。
但想歸想，總要拿資料驗證。我們查了三檔股票從 7/30 到 8/11 的股價，還有證交所每天公布的三大法人買賣超。
南亞科是主角，營收爆量；華邦電一樣是記憶體股，拿來對照；台積電營收穩定、規模最大，當另一組對照。
先偷講一點：查完之後，有兩段跟我們想的不一樣。（約 40 秒）`,
  `先看新聞寫了什麼。南亞科 7 月營收 438.68 億，跟去年 7 月比多了 719%，跟 6 月比也多了快一半，1 到 7 月累計 1,755 億。
公司的說法是，月增主要來自合約換約，新合約 7 月 7 號就生效了。外資也很樂觀，預估第三季 DDR4 合約價漲三成，目標價喊 580。
這些數字單看，任何人都會覺得是大利多。（約 35 秒）`,
  `可是把股價畫出來就不一樣了。7 月 30 號南亞科最低到 328 元，到 8 月 4 號公告當天收 436，不到一個禮拜漲了 32.9%。
也就是說，新聞還沒出來，股價已經先跑了三成多。
8/05 開盤直接跳到 469，這就是追價的人買到的價格，但收盤只剩 445。後面幾天震盪往上，8/10 漲停到 502。
中間 7/31 和 8/03 的收盤我們沒查到，所以用虛線連起來。（約 45 秒）`,
  `為什麼會這樣？財務學有個很基本的想法：股價在意的是比大家原本猜的好多少，而不是消息本身好不好。
Fama 的效率市場假說說，公開資訊很快就會反映到價格；Ball 和 Brown 在 1968 年也發現，盈餘公布之前，股價就已經反映了大半。
所以 8/04 的公告比較像對答案。大家早就猜到 7 月會很好看，公告只是確認，沒什麼驚喜。（約 40 秒）`,
  `但這個解釋不是萬用的。我們拿三檔股票比公告隔天的表現，扣掉大盤。
南亞科隔天漲 2.06%，大盤漲 2.88%，反而輸大盤 0.82%，符合剛剛的說法。台積電公告前沒漲，隔天也只比大盤多 0.2%，同樣沒什麼驚喜。
問題是華邦電：公告前一樣先漲了 38%，隔天卻漲停，贏大盤 8.2%。8/10 那天記憶體股是一起漲的，所以這 8% 裡有多少是營收、多少是族群行情，我們分不出來。
這是我們資料的限制，先跟大家講清楚。（約 45 秒）`,
  `既然股價比新聞早了 33%，下一個問題就很自然：到底是誰比新聞早知道？（約 15 秒）`,
  `我們把這個消息出現的時間排出來。最早知道的是公司自己，新合約 7/07 就生效，7 月營收會跳多少，公司心裡有數。當然，內部人依法不能拿這個去交易。
接著是法人。他們有研究團隊，做產業調查、跑供應鏈；7/30 到 8/04 股價漲了三成，公告當天三大法人買超兩萬六千多張。
分析師在公告前後調整預估，喊出目標價 580。最後才是散戶，8/05 早上看到新聞，開盤 469 買進。
要講清楚：股價先漲，也可能只是記憶體報價在漲。『法人先知道』是我們從時間差推出來的，不是直接證據。（約 50 秒）`,
  `這條時間線，剛好可以用三個模型來看。
公告前，是 Kyle 的知情交易模型：知道比較多的人不會一次買完，會拆小單、混在一般交易裡，價格就被一路墊高。
公告的時候，是訊號理論。營收數字要經過會計查核，是有成本的訊號；目標價、樂觀說法幾乎不用成本，Crawford 和 Sobel 叫它廉價溝通，不一定可信。438 億是事實，580 元是看法。
公告之後，散戶面對的是 Akerlof 的逆選擇：他分不出 469 元裡已經算進多少預期，只能照市場價買。
補一句，Grossman 和 Stiglitz 說過，資訊要花錢取得，所以價格不可能完全反映資訊，這也是法人願意花錢做研究的原因。（約 55 秒）`,
  `我們把散戶和法人寫成一個簡單的賽局。數字是示意的，−5 參考 8/05 追開盤那天的 −5.1%。
散戶追價、法人續抱，大家都賺 3；法人出貨，散戶賠 5。重點在紅框這一列：追價的結果從 +3 到 −5，全看法人那一欄，可是法人怎麼選，散戶要等隔天籌碼公布才知道。
用這組數字算，你得相信法人續抱的機率超過八分之五，追價的期望值才會大於零。
而且這個賽局沒有穩定的答案：散戶追，法人就想出貨；散戶不追，法人寧願續抱，雙方一直在猜對方。（約 50 秒）`,
  `那 8/05 那天，法人到底有沒有倒貨？我們查了證交所的三大法人買賣超。
公告當天三大法人合計買超 26,361 張；隔天 8/05 降到 8,149 張，大概剩三成。拆開看，外資還是買 7,255 張，投信買 3,917 張，只有自營商賣了 3,023 張。
到了 8/10，外資又大買三萬多張，股價漲停。
所以資料不支持『法人倒貨』。比較準確的說法是：法人的買盤降溫了，但沒有在賣。這是我們第一個被資料推翻的假設。（約 45 秒）`,
  `另外兩檔的籌碼長得不太一樣。華邦電是 8/07 盤後公告，公告當天外資賣超四萬三千多張，接下來兩天又買回五萬七千張，有點像先下車、看完數字再上車。
台積電的張數看起來幾乎沒動，但要注意，台積電一張兩千多塊，8/11 外資買超 3,498 張，用收盤價換算大約 84 億，其實不小，可是股價只動了 0.63%。
我們的解讀是，台積電被太多人盯著，7 月營收很難讓人意外。（約 40 秒）`,
  `所以沒有人倒貨給散戶。那追高的風險，到底藏在哪裡？我們找到三個地方：景氣循環、槓桿，還有我們自己的腦袋。（約 15 秒）`,
  `第一個是景氣循環。記憶體是很典型的循環產業。景氣往上時，合約價漲、獲利暴增，本益比的分母 E 變很大，本益比就變得很低，看起來很便宜。
但股價通常比獲利早一步走，紅色虛線就是股價。獲利還在創高的時候，股價可能已經在高點附近。等循環反轉，E 往下修，本益比反而變高，股價一路跌。
南亞科的年增 719%，公司自己也說了，是去年基期很低再加上換約，不代表可以一直這樣長。所以在循環股身上，低本益比常常是高點的訊號。（約 45 秒）`,
  `第二個是槓桿。假設你用融資買，自己出 40、跟券商借 60，買進 100 元的股票。維持率是股票市值除以借款，一開始是 166.7%。
股價跌 10%，維持率掉到 150%，你的本金已經少了四分之一。跌到 78 元，也就是跌 22%，維持率碰到 130% 的追繳線，這時候本金只剩 18，虧了 55%。股價跌兩成，你的錢少一半以上。
不過要說明，我們沒拿到南亞科每天的融資餘額。理財周刊提到南亞科融資使用率只有 10.62%，槓桿多半在 7 月就洗過一輪，所以這頁是在講機制，不是說這次真的有人被斷頭。（約 45 秒）`,
  `第三個是我們自己的腦袋。行為財務學把追高的過程拆得很清楚。
看到漲停、新聞天天報，大家都在買，你就怕錯過。Bikhchandani 他們叫這個資訊串流：看別人買就跟，把自己手上的資訊放一邊。
下單的時候，你覺得自己比別人懂，這是過度自信。Barber 和 Odean 發現交易越頻繁的人績效越差，Barber 等人 2009 年那篇用的還是台灣證交所的資料。
最後被套住了。賠錢的痛大約是賺錢快樂的兩倍，所以捨不得賣，想等回本；賺錢的反而太早賣，這是處置效應。（約 45 秒）`,
  `最後看誘因。這則好消息從公司出發：公司公布創高營收，股價和募資都更順；券商喊出 580 的目標價，帶來交易量；媒體用『創高』『漲停』下標，帶來點擊；最後散戶看到標題進場，付的是全價。
每個人都沒有說謊，但整條鏈加起來，好消息就被放大了。
Fischer Black 有篇論文就叫〈Noise〉，意思是很多人當成資訊在交易的東西，其實只是雜訊，因為它早就反映在價格裡了。（約 35 秒）`,
  `回到開場那個 8/05 開盤買進的人。他第一天賠 5.1%，8/06、8/07 還是小賠，但到了 8/10，股價漲停到 502，他反而賺了 7%，8/11 也還有 4.3%。
所以法人沒有倒貨給他，他也沒有被套牢。但他付的是全價，好消息早就算在 469 元裡了，他後來賺到的，是記憶體行情還沒結束。
換一個月份、換一檔股票，同樣的買法結果可能完全相反。（約 45 秒）`,
  `回頭看我們一開始的假設。（按一下）第一段『散戶追利多』成立：公告前就漲了 32.9%，追開盤的人當天賠 5.1%，這是價格資料，證據強。
（按一下）第二段『法人趁機倒貨』，資料不支持，隔天法人合計還是買超。
（按一下）第三段『散戶被套牢』，證據偏弱：三個交易日後就回到 +7%，我們也沒有個股的融資資料。
三段只有一段站得住。我們覺得這反而是這份報告最有價值的地方：題目本身的假設，被我們自己的資料修正了。（約 40 秒）`,
  `如果要給散戶一點實際的建議，我們整理成下單前的四個問題，每一題都附上南亞科這次的答案。
公告前已經漲多少？南亞科漲了 32.9%。法人隔天還在買嗎？買超剩三成，自營商轉賣。是不是景氣循環的高點？年增 720% 主要來自低基期。如果跌 22%，你撐得住嗎？融資六成就會碰到追繳線。
一句話講：不要用大家都知道的消息，去賭大家還不知道的結果。（約 40 秒）`,
  `這份報告也有很多回答不了的事。我們只看了三檔股票、一個月份，是個案。沒有分析師的共識預期，算不出真正的意外有多大。沒有個股每天的融資餘額。兩檔記憶體股的反應剛好相反，也分不開營收和族群的影響。
最後想留一個問題給大家：月營收在盤後公布，法人籌碼隔天才公布，這樣的揭露時間，是不是讓散戶永遠慢一步？
還有媒體：『創高』『漲停』這種標題，會不會讓追高更嚴重？等一下很歡迎討論。（約 40 秒）`,
  `最後用一句話收尾。營收回答的是這家公司好不好；股價回答的是，這個價錢現在還划不划算。
下次看到好消息，可以先問自己：這件事，我是第幾個知道的？
我們的報告到這裡，謝謝大家。（約 25 秒）`,
  undefined,
  undefined,
];
// @notes-end
