/* MBTI 16型人格 — main app */

const { useState, useEffect, useMemo } = React;

// ---------- Abstract geometric visualization for "population" ----------
function PopulationViz({ pct }) {
  // 100 dots arranged in a 10×10 grid; pct dots are "filled"
  const filled = Math.round(pct);
  const dots = [];
  for (let i = 0; i < 100; i++) {
    const row = Math.floor(i / 10);
    const col = i % 10;
    const x = 10 + col * 9;
    const y = 10 + row * 9;
    const isOn = i < filled;
    dots.push(
      <circle
        key={i}
        cx={x}
        cy={y}
        r={isOn ? 2.5 : 1.2}
        fill={isOn ? "var(--ink)" : "none"}
        stroke="var(--line)"
        strokeWidth="0.6"
        style={{
          transition: `all 0.6s var(--ease) ${i * 0.005}s`,
        }}
      />
    );
  }
  return (
    <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
      {dots}
    </svg>
  );
}

// ---------- Dimensions geometric viz: a quadrilateral inside a square ----------
function DimensionsViz({ dims }) {
  // dims: { EI, SN, TF, JP } — each 0..100
  // Place a quadrilateral with 4 axis points scaled by dimension
  // EI horizontal-left, SN vertical-top, TF horizontal-right, JP vertical-bottom
  // Higher value = further from center
  const cx = 50, cy = 50;
  const max = 38;
  const ei = dims.EI / 100;  // 0=I 1=E
  const sn = dims.SN / 100;  // 0=S 1=N
  const tf = dims.TF / 100;  // 0=F 1=T
  const jp = dims.JP / 100;  // 0=P 1=J

  // Determine which side each pole is on
  // Left: I (1-ei), Right: E (ei)
  // We'll plot dominant side per axis
  const eiX = ei > 0.5 ? cx + max * (ei - 0.5) * 2 : cx - max * (0.5 - ei) * 2;
  const snY = sn > 0.5 ? cy - max * (sn - 0.5) * 2 : cy + max * (0.5 - sn) * 2;
  // Map TF onto secondary axis (45 deg from EI line)? Use diagonals.
  // Instead: 4 axes at 0, 90, 180, 270, each pole at one direction
  // EI axis: 0° = E, 180° = I
  // SN axis: 90° (up) = N, 270° (down) = S
  // TF axis: ... we need 4 separate axes. Let's do 8 directions or just show 4 axes with poles on each end as ticks.

  // New approach: 4 axes (horizontal pair, vertical pair, two diagonals).
  // Place 4 points based on dominant pole, draw connected quad.

  // Even better: standard radar at 4 axes (top, right, bottom, left), each axis showing dominance (0-100) of that pole.
  // top = N strength (if N dominant, else 0 from N side, instead show on bottom S)
  // Actually for visual elegance, show 8-point star where each pole has a magnitude

  // Use 8-axis: I, N, F, J on one diamond; E, S, T, P on opposite
  // Simpler: 4 axis showing which pole and how strongly. Each axis at 0/90/180/270.
  // Axis-up = N or S (dominant one); right = E or I; etc.

  const poles = [
    { label: dims.SN > 50 ? "N" : "S", strength: Math.abs(dims.SN - 50) / 50, angle: -Math.PI/2 },
    { label: dims.EI > 50 ? "E" : "I", strength: Math.abs(dims.EI - 50) / 50, angle: 0 },
    { label: dims.JP > 50 ? "J" : "P", strength: Math.abs(dims.JP - 50) / 50, angle: Math.PI/2 },
    { label: dims.TF > 50 ? "T" : "F", strength: Math.abs(dims.TF - 50) / 50, angle: Math.PI },
  ];

  const points = poles.map(p => ({
    x: cx + Math.cos(p.angle) * (8 + p.strength * 30),
    y: cy + Math.sin(p.angle) * (8 + p.strength * 30),
    label: p.label,
    strength: p.strength,
  }));

  const polyD = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
      {/* outer guide square (rotated 45deg = diamond) */}
      <path
        d="M50 8 L92 50 L50 92 L8 50 Z"
        fill="none"
        stroke="var(--line-soft)"
        strokeWidth="0.4"
      />
      <path
        d="M50 20 L80 50 L50 80 L20 50 Z"
        fill="none"
        stroke="var(--line-soft)"
        strokeWidth="0.4"
      />
      <path
        d="M50 32 L68 50 L50 68 L32 50 Z"
        fill="none"
        stroke="var(--line-soft)"
        strokeWidth="0.4"
      />
      {/* cross axes */}
      <line x1="50" y1="8" x2="50" y2="92" stroke="var(--line-soft)" strokeWidth="0.4" />
      <line x1="8" y1="50" x2="92" y2="50" stroke="var(--line-soft)" strokeWidth="0.4" />

      {/* the personality polygon */}
      <path
        d={polyD}
        fill="var(--ink)"
        fillOpacity="0.06"
        stroke="var(--ink)"
        strokeWidth="0.8"
        strokeLinejoin="round"
        style={{
          animation: "polyDraw 1.4s var(--ease) 0.3s both",
        }}
      />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="2" fill="var(--ink)" />
        </g>
      ))}

      {/* pole labels at edges */}
      <text x="50" y="6" textAnchor="middle" fontSize="6" fill="var(--ink-light)" fontFamily="var(--sans)" letterSpacing="2">
        {dims.SN > 50 ? "N" : "S"}
      </text>
      <text x="96" y="52" textAnchor="end" fontSize="6" fill="var(--ink-light)" fontFamily="var(--sans)">
        {dims.EI > 50 ? "E" : "I"}
      </text>
      <text x="50" y="98" textAnchor="middle" fontSize="6" fill="var(--ink-light)" fontFamily="var(--sans)">
        {dims.JP > 50 ? "J" : "P"}
      </text>
      <text x="4" y="52" textAnchor="start" fontSize="6" fill="var(--ink-light)" fontFamily="var(--sans)">
        {dims.TF > 50 ? "T" : "F"}
      </text>
    </svg>
  );
}

// Polygon draw animation
const styleSheet = document.createElement('style');
styleSheet.textContent = `
@keyframes polyDraw {
  from { opacity: 0; transform: scale(0.85); transform-origin: center; }
  to { opacity: 1; transform: scale(1); transform-origin: center; }
}
`;
document.head.appendChild(styleSheet);

// ---------- Flower botanical viz (decorative geometric) ----------
function FlowerBotanicalViz({ flowerKey }) {
  // Decorative botanical illustration: large flower + concentric rings
  return (
    <svg viewBox="0 0 200 200" style={{ width: "100%", height: "100%" }}>
      <circle cx="100" cy="100" r="92" fill="none" stroke="var(--line-soft)" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="var(--line-soft)" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="48" fill="none" stroke="var(--line-soft)" strokeWidth="0.5" />
      {/* tick marks at 30° */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 100 + Math.cos(rad) * 92;
        const y1 = 100 + Math.sin(rad) * 92;
        const x2 = 100 + Math.cos(rad) * 96;
        const y2 = 100 + Math.sin(rad) * 96;
        return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--line)" strokeWidth="0.6" />;
      })}
      {/* The flower itself, scaled */}
      <g transform="translate(50, 50) scale(1)">
        {window.FLOWER_SVGS[flowerKey] || window.FLOWER_SVGS.daisy}
      </g>
    </svg>
  );
}

// ---------- Home Page ----------
function HomePage({ onSelect }) {
  const groupNames = window.MBTI_GROUPS;

  return (
    <div className="home">
      <header className="home-header">
        <div className="home-title">
          <h1>十六種綻放</h1>
          <div className="en">Sixteen Blooms · An MBTI Garden</div>
        </div>
        <div className="home-meta">
          <strong>MBTI · 十六型人格</strong><br/>
          二〇二六 春 · Bilingual Edition<br/>
          A Personality Florilegium
        </div>
      </header>

      <p className="intro">
        每一種人格，都像一種花——以自己的節奏、香氣、姿態，在世界的角落安靜地存在。
        <span className="en">Each personality blooms in its own season. Choose a flower to read its story.</span>
      </p>

      <div className="legend">
        <div className="legend-item">
          <span className="legend-swatch" style={{background: 'var(--tint-nt)'}}></span>
          NT · 分析家 Analysts
        </div>
        <div className="legend-item">
          <span className="legend-swatch" style={{background: 'var(--tint-nf)'}}></span>
          NF · 外交官 Diplomats
        </div>
        <div className="legend-item">
          <span className="legend-swatch" style={{background: 'var(--tint-sj)'}}></span>
          SJ · 守護者 Sentinels
        </div>
        <div className="legend-item">
          <span className="legend-swatch" style={{background: 'var(--tint-sp)'}}></span>
          SP · 探險家 Explorers
        </div>
      </div>

      <div className="grid stagger">
        {window.MBTI_TYPES.map((t) => (
          <button
            key={t.code}
            className="cell"
            data-group={t.group}
            onClick={() => onSelect(t.code)}
          >
            <div className="cell-top">
              <span className="cell-code">{t.code}</span>
              <span className="cell-num">№ {t.num}</span>
            </div>
            <div className="cell-flower">
              <window.Flower name={t.flowerKey} />
            </div>
            <div className="cell-bottom">
              <div className="cell-name">{t.nameCn}</div>
              <div className="cell-name-en">{t.nameEn}</div>
              <div className="cell-flower-name">
                {t.flowerCn} · {t.flowerEn}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------- Detail Page ----------
function DetailPage({ code, onBack, onNav }) {
  const t = window.MBTI_BY_CODE[code];
  const idx = window.MBTI_TYPES.findIndex(x => x.code === code);
  const prev = window.MBTI_TYPES[(idx - 1 + 16) % 16];
  const next = window.MBTI_TYPES[(idx + 1) % 16];

  // scroll to top on type change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [code]);

  return (
    <div className="detail" key={code}>
      <nav className="detail-nav">
        <button className="back-btn" onClick={onBack}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          回到花園 · All Blooms
        </button>
        <div className="nav-code">
          № {t.num} / 16 — {t.code}
        </div>
      </nav>

      {/* HERO */}
      <section className="detail-hero">
        <div className="hero-text">
          <div className="eyebrow">
            <span className="line"></span>
            {t.groupNameCn} · {t.groupNameEn}
          </div>
          <div className="hero-code">{t.code.split('').join(' · ')}</div>
          <h1 className="hero-name">{t.nameCn}</h1>
          <div className="hero-name-en">The {t.nameEn}</div>
          <div className="hero-tagline">{t.tagline}</div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-label">花語 · Flower</div>
              <div className="stat-value" style={{fontSize: '24px'}}>{t.flowerCn}</div>
            </div>
            <div className="stat">
              <div className="stat-label">人口 · Population</div>
              <div className="stat-value">{t.population}<span className="unit">%</span></div>
            </div>
            <div className="stat">
              <div className="stat-label">編號 · No.</div>
              <div className="stat-value">{t.num}</div>
            </div>
          </div>
        </div>
        <div className="hero-flower">
          <div className="hero-flower-bg"></div>
          <div className="hero-flower-ring"></div>
          <div className="hero-flower-svg bloom" key={`bloom-${code}`}>
            {window.FLOWER_SVGS[t.flowerKey]}
          </div>
        </div>
      </section>

      {/* DESCRIPTION */}
      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-title-en">Portrait</div>
            <div className="section-title">人格描述</div>
          </div>
          <div className="section-num">— 01</div>
        </div>
        <div className="description-grid">
          <div>
            <p style={{marginBottom: '24px'}}>{t.description.p1}</p>
            <p>{t.description.p2}</p>
          </div>
          <div className="description-pull">{t.pull}</div>
        </div>
      </section>

      {/* DIMENSIONS */}
      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-title-en">Dimensions</div>
            <div className="section-title">四維傾向</div>
          </div>
          <div className="section-num">— 02</div>
        </div>
        <div className="dims">
          <div className="dims-viz">
            <DimensionsViz dims={t.dimensions} />
          </div>
          <div className="dims-list">
            <DimRow
              left={{ letter: "E", name: "Extraversion 外向", active: t.dimensions.EI > 50 }}
              right={{ letter: "I", name: "Introversion 內向", active: t.dimensions.EI <= 50 }}
              value={t.dimensions.EI}
            />
            <DimRow
              left={{ letter: "S", name: "Sensing 實感", active: t.dimensions.SN <= 50 }}
              right={{ letter: "N", name: "Intuition 直覺", active: t.dimensions.SN > 50 }}
              value={t.dimensions.SN}
            />
            <DimRow
              left={{ letter: "T", name: "Thinking 思考", active: t.dimensions.TF > 50 }}
              right={{ letter: "F", name: "Feeling 情感", active: t.dimensions.TF <= 50 }}
              value={t.dimensions.TF}
            />
            <DimRow
              left={{ letter: "J", name: "Judging 判斷", active: t.dimensions.JP > 50 }}
              right={{ letter: "P", name: "Perceiving 感知", active: t.dimensions.JP <= 50 }}
              value={t.dimensions.JP}
            />
          </div>
        </div>
      </section>

      {/* POPULATION */}
      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-title-en">Population</div>
            <div className="section-title">人口分布</div>
          </div>
          <div className="section-num">— 03</div>
        </div>
        <div className="pop">
          <div className="pop-viz">
            <PopulationViz pct={t.population} />
          </div>
          <div className="pop-info">
            <div className="pop-big">
              {t.population}<span className="pct">%</span>
            </div>
            <p className="pop-desc">
              全球每一百人之中，約有 {Math.round(t.population)} 人屬於「{t.nameCn}」這種類型。
              <br /><br />
              In every hundred souls, around {Math.round(t.population)} bloom as {t.nameEn}s—a rarity measured not in numbers but in presence.
            </p>
          </div>
        </div>
      </section>

      {/* CAREERS */}
      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-title-en">Vocations</div>
            <div className="section-title">適合的職業</div>
          </div>
          <div className="section-num">— 04</div>
        </div>
        <div className="careers-list">
          {t.careers.map((c, i) => (
            <div className="career" key={i}>
              <div className="career-num">№ {String(i + 1).padStart(2, '0')}</div>
              <div className="career-name">{c.cn}</div>
              <div className="career-name-en">{c.en}</div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPATIBLE */}
      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-title-en">Companions</div>
            <div className="section-title">相容人格</div>
          </div>
          <div className="section-num">— 05</div>
        </div>
        <div className="compat-grid">
          {t.compatible.map((c, i) => {
            const ct = window.MBTI_BY_CODE[c.code];
            return (
              <div
                key={i}
                className="compat-card"
                onClick={() => onNav(c.code)}
              >
                <div className="compat-relation">{c.relationEn}</div>
                <div className="compat-flower">
                  {window.FLOWER_SVGS[ct.flowerKey]}
                </div>
                <div className="compat-code">{ct.code}</div>
                <div className="compat-name">{ct.nameCn} · {ct.nameEn}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FLOWER MEANING */}
      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-title-en">The Flower</div>
            <div className="section-title">花語與意義</div>
          </div>
          <div className="section-num">— 06</div>
        </div>
        <div className="flower-meaning">
          <div className="flower-meaning-viz">
            <FlowerBotanicalViz flowerKey={t.flowerKey} />
          </div>
          <div className="flower-meaning-text">
            <div className="flower-cn">{t.flowerCn}</div>
            <div className="flower-en">{t.flowerEn}</div>
            <div className="flower-language">花語 · Flower Language</div>
            <div className="flower-language-cn">「{t.flowerLanguageCn}」</div>
            <p className="flower-desc">{t.flowerDesc}</p>
          </div>
        </div>
      </section>

      {/* FOOTER NAV */}
      <footer className="detail-footer">
        <button className="nav-link" onClick={() => onNav(prev.code)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          № {prev.num} · {prev.nameCn}
        </button>
        <div>Sixteen Blooms · 2026</div>
        <button className="nav-link" onClick={() => onNav(next.code)}>
          № {next.num} · {next.nameCn}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </footer>
    </div>
  );
}

function DimRow({ left, right, value }) {
  // value is 0..100; 50 is center.
  // The bar should grow toward whichever side's letter is "active".
  // Dominance strength = distance from center, doubled to 0..100.
  const side = left.active ? "left" : "right";
  const pct = Math.abs(value - 50) * 2;
  const isLeft = side === "left";

  return (
    <div className="dim-row">
      <div className="dim-side">
        <span className={`dim-letter ${left.active ? 'active' : ''}`}>{left.letter}</span>
        <span className="dim-name">{left.name}</span>
      </div>
      <div className="dim-bar" data-side={side} style={{ '--pct': pct }}>
        <div className="dim-pct" style={isLeft ? { right: `calc(50% + 8px)` } : { left: `calc(50% + 8px)` }}>
          {Math.round(pct)}%
        </div>
      </div>
      <div className="dim-side right">
        <span className={`dim-letter ${right.active ? 'active' : ''}`}>{right.letter}</span>
        <span className="dim-name">{right.name}</span>
      </div>
    </div>
  );
}

// ---------- App root ----------
function App() {
  const [view, setView] = useState('home'); // 'home' or 'detail'
  const [selected, setSelected] = useState(null);
  const [transitioning, setTransitioning] = useState(false);

  const goToDetail = (code) => {
    setTransitioning(true);
    setTimeout(() => {
      setSelected(code);
      setView('detail');
      setTransitioning(false);
    }, 350);
  };

  const goToHome = () => {
    setTransitioning(true);
    setTimeout(() => {
      setView('home');
      setTransitioning(false);
    }, 300);
  };

  const navigateType = (code) => {
    setTransitioning(true);
    setTimeout(() => {
      setSelected(code);
      setTransitioning(false);
    }, 250);
  };

  return (
    <div className={transitioning ? 'page-leave' : ''}>
      {view === 'home'
        ? <HomePage onSelect={goToDetail} />
        : <DetailPage code={selected} onBack={goToHome} onNav={navigateType} />
      }
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
