/* Sixteen minimal line-art flowers
   Each flower lives in a 100x100 viewBox, stroke-based.
   Stroke color is controlled by parent CSS. */

const F = {};

// ---------- IRIS 鳶尾 (INTJ) — angular tri-petal ----------
F.iris = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    {/* stem */}
    <path d="M50 56 L50 96" />
    {/* leaves */}
    <path d="M50 80 Q40 78 38 92" />
    <path d="M50 84 Q60 82 62 96" />
    {/* upper petal — vertical */}
    <path d="M50 56 Q42 36 50 18 Q58 36 50 56 Z" />
    {/* left falling petal */}
    <path d="M50 56 Q30 52 22 64 Q34 62 50 56 Z" />
    {/* right falling petal */}
    <path d="M50 56 Q70 52 78 64 Q66 62 50 56 Z" />
    {/* center beard */}
    <path d="M48 54 L52 54" />
  </svg>
);

// ---------- FOXGLOVE 毛地黃 (INTP) — bell-shaped spike ----------
F.foxglove = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 96 L50 30" />
    <path d="M50 84 Q44 80 40 76 Q44 90 50 88" />
    <path d="M50 70 Q40 64 34 60 Q42 78 50 76" />
    <path d="M50 54 Q38 48 30 44 Q40 64 50 60" />
    <path d="M50 38 Q60 32 68 28 Q58 48 50 44" />
    <path d="M50 24 Q44 18 42 12 Q50 16 50 24" />
    <path d="M50 30 Q56 24 56 18" />
  </svg>
);

// ---------- SUNFLOWER 向日葵 (ENTJ) — radial petals + disk ----------
F.sunflower = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 60 L50 96" />
    <path d="M50 86 Q38 82 36 96" />
    <circle cx="50" cy="44" r="9" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => {
      const rad = (deg * Math.PI) / 180;
      const x1 = 50 + Math.cos(rad) * 9;
      const y1 = 44 + Math.sin(rad) * 9;
      const x2 = 50 + Math.cos(rad) * 22;
      const y2 = 44 + Math.sin(rad) * 22;
      const xm1 = 50 + Math.cos(rad - 0.18) * 20;
      const ym1 = 44 + Math.sin(rad - 0.18) * 20;
      const xm2 = 50 + Math.cos(rad + 0.18) * 20;
      const ym2 = 44 + Math.sin(rad + 0.18) * 20;
      return (
        <path key={deg} d={`M${x1} ${y1} Q${xm1} ${ym1} ${x2} ${y2} Q${xm2} ${ym2} ${x1} ${y1} Z`} />
      );
    })}
    <circle cx="50" cy="44" r="3" />
  </svg>
);

// ---------- DANDELION 蒲公英 (ENTP) — seed head, scattering ----------
F.dandelion = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 50 L50 96" />
    <path d="M50 80 Q40 76 36 90" />
    <circle cx="50" cy="44" r="3" />
    {[0, 22, 45, 67, 90, 112, 135, 157, 180, 202, 225, 247, 270, 292, 315, 337].map(deg => {
      const rad = (deg * Math.PI) / 180;
      const r = 4;
      const x1 = 50 + Math.cos(rad) * r;
      const y1 = 44 + Math.sin(rad) * r;
      const x2 = 50 + Math.cos(rad) * 20;
      const y2 = 44 + Math.sin(rad) * 20;
      return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} />;
    })}
    {/* scattered seeds */}
    <circle cx="22" cy="22" r="1.2" />
    <circle cx="78" cy="20" r="1" />
    <circle cx="86" cy="50" r="1.2" />
    <circle cx="14" cy="58" r="1" />
    <circle cx="30" cy="10" r="1" />
    <circle cx="68" cy="8" r="1" />
  </svg>
);

// ---------- WHITE LILY 白百合 (INFJ) — six-pointed star ----------
F.lily = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 56 L50 96" />
    <path d="M50 80 Q42 76 38 88" />
    {[0, 60, 120, 180, 240, 300].map(deg => {
      const rad = (deg * Math.PI) / 180;
      const tipX = 50 + Math.cos(rad - Math.PI / 2) * 28;
      const tipY = 44 + Math.sin(rad - Math.PI / 2) * 28;
      const cx1 = 50 + Math.cos(rad - Math.PI / 2 - 0.5) * 14;
      const cy1 = 44 + Math.sin(rad - Math.PI / 2 - 0.5) * 14;
      const cx2 = 50 + Math.cos(rad - Math.PI / 2 + 0.5) * 14;
      const cy2 = 44 + Math.sin(rad - Math.PI / 2 + 0.5) * 14;
      return <path key={deg} d={`M50 44 Q${cx1} ${cy1} ${tipX} ${tipY} Q${cx2} ${cy2} 50 44 Z`} />;
    })}
    {/* stamens */}
    <line x1="50" y1="44" x2="50" y2="38" />
    <line x1="50" y1="44" x2="46" y2="40" />
    <line x1="50" y1="44" x2="54" y2="40" />
  </svg>
);

// ---------- VIOLET 紫羅蘭 (INFP) — 5 round petals, asymmetric ----------
F.violet = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 56 L48 96" />
    <path d="M48 86 Q40 80 36 94" />
    <path d="M48 78 Q56 74 62 84" />
    {/* 2 upper petals */}
    <ellipse cx="38" cy="36" rx="9" ry="11" transform="rotate(-25 38 36)" />
    <ellipse cx="62" cy="36" rx="9" ry="11" transform="rotate(25 62 36)" />
    {/* 2 side petals */}
    <ellipse cx="30" cy="52" rx="10" ry="9" transform="rotate(-60 30 52)" />
    <ellipse cx="70" cy="52" rx="10" ry="9" transform="rotate(60 70 52)" />
    {/* lower petal */}
    <ellipse cx="50" cy="58" rx="12" ry="8" />
    {/* center */}
    <circle cx="50" cy="46" r="3" />
  </svg>
);

// ---------- ROSE 玫瑰 (ENFJ) — spiral concentric ----------
F.rose = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 56 L50 96" />
    <path d="M50 78 Q40 74 36 88" />
    <path d="M50 82 Q60 78 64 92" />
    {/* outer petals */}
    <path d="M50 22 Q72 28 72 44 Q72 60 50 66 Q28 60 28 44 Q28 28 50 22 Z" />
    {/* middle */}
    <path d="M50 28 Q66 34 66 44 Q66 54 50 60 Q34 54 34 44 Q34 34 50 28 Z" />
    {/* inner spiral */}
    <path d="M50 36 Q60 40 58 48 Q54 54 46 50 Q42 44 50 36 Z" />
    {/* center curl */}
    <path d="M50 42 Q54 45 50 48" />
  </svg>
);

// ---------- DAISY 雛菊 (ENFP) — simple radial 8 petals ----------
F.daisy = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 60 L50 96" />
    <path d="M50 82 Q42 78 38 92" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => {
      const rad = (deg * Math.PI) / 180;
      const cx = 50 + Math.cos(rad - Math.PI / 2) * 16;
      const cy = 44 + Math.sin(rad - Math.PI / 2) * 16;
      return (
        <ellipse
          key={deg}
          cx={cx}
          cy={cy}
          rx="5"
          ry="10"
          transform={`rotate(${deg} ${cx} ${cy})`}
        />
      );
    })}
    <circle cx="50" cy="44" r="5" />
  </svg>
);

// ---------- TULIP 鬱金香 (ISTJ) — closed cup ----------
F.tulip = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 54 L50 96" />
    {/* leaf */}
    <path d="M50 72 Q34 64 30 82 Q40 78 50 80" />
    <path d="M50 76 Q66 70 70 86 Q60 82 50 84" />
    {/* tulip cup — three rounded petals */}
    <path d="M34 54 Q34 28 50 24 Q66 28 66 54" />
    <path d="M34 54 Q42 40 50 54" />
    <path d="M66 54 Q58 40 50 54" />
    <path d="M50 24 L50 54" />
  </svg>
);

// ---------- LILY OF THE VALLEY 鈴蘭 (ISFJ) — hanging bells ----------
F.bellflower = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    {/* stem */}
    <path d="M40 14 Q56 50 60 96" />
    {/* leaf */}
    <path d="M62 76 Q82 62 88 80 Q76 76 64 86" />
    {/* bells */}
    <path d="M34 32 Q30 36 32 42 Q38 44 42 38 Q40 32 34 32 Z" />
    <line x1="38" y1="22" x2="38" y2="32" />
    <path d="M44 48 Q40 52 42 58 Q48 60 52 54 Q50 48 44 48 Z" />
    <line x1="48" y1="38" x2="48" y2="48" />
    <path d="M50 64 Q46 68 48 74 Q54 76 58 70 Q56 64 50 64 Z" />
    <line x1="54" y1="54" x2="54" y2="64" />
    <path d="M54 80 Q50 84 52 90 Q58 92 62 86 Q60 80 54 80 Z" />
    <line x1="58" y1="70" x2="58" y2="80" />
  </svg>
);

// ---------- PEONY 牡丹 (ESTJ) — layered round ----------
F.peony = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 64 L50 96" />
    <path d="M50 82 Q38 78 34 92" />
    <path d="M50 78 Q62 74 66 88" />
    {/* outer ring of petals */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => {
      const rad = (deg * Math.PI) / 180;
      const cx = 50 + Math.cos(rad - Math.PI / 2) * 14;
      const cy = 42 + Math.sin(rad - Math.PI / 2) * 14;
      return <circle key={`o${deg}`} cx={cx} cy={cy} r="10" />;
    })}
    {/* inner ring */}
    {[22, 67, 112, 157, 202, 247, 292, 337].map(deg => {
      const rad = (deg * Math.PI) / 180;
      const cx = 50 + Math.cos(rad - Math.PI / 2) * 7;
      const cy = 42 + Math.sin(rad - Math.PI / 2) * 7;
      return <circle key={`i${deg}`} cx={cx} cy={cy} r="6" />;
    })}
    <circle cx="50" cy="42" r="3" />
  </svg>
);

// ---------- CARNATION 康乃馨 (ESFJ) — ruffled fringed top ----------
F.carnation = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 56 L50 96" />
    <path d="M50 70 Q40 66 38 80" />
    <path d="M50 82 Q60 78 62 92" />
    {/* calyx */}
    <path d="M44 56 L40 70 L60 70 L56 56 Z" />
    {/* ruffled top - lots of small arcs */}
    <path d="M28 44 Q26 30 36 26 Q34 22 42 22 Q44 14 52 18 Q56 12 62 20 Q72 18 70 28 Q80 30 76 40 Q82 46 74 52 Q70 58 60 56 L40 56 Q30 58 28 52 Q22 48 28 44 Z" />
    <path d="M36 34 Q40 30 44 34" />
    <path d="M50 28 Q54 24 58 28" />
    <path d="M60 38 Q64 34 68 38" />
    <path d="M42 42 Q46 38 50 42" />
    <path d="M52 44 Q56 40 60 44" />
  </svg>
);

// ---------- CEREUS 曇花 (ISTP) — pointed star burst ----------
F.cereus = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 56 L50 96" />
    <path d="M50 78 Q38 76 36 92" />
    {/* sharp pointed petals */}
    {[0, 51, 102, 154, 205, 256, 307].map(deg => {
      const rad = (deg * Math.PI) / 180;
      const tipX = 50 + Math.cos(rad - Math.PI / 2) * 28;
      const tipY = 44 + Math.sin(rad - Math.PI / 2) * 28;
      const c1x = 50 + Math.cos(rad - Math.PI / 2 - 0.25) * 12;
      const c1y = 44 + Math.sin(rad - Math.PI / 2 - 0.25) * 12;
      const c2x = 50 + Math.cos(rad - Math.PI / 2 + 0.25) * 12;
      const c2y = 44 + Math.sin(rad - Math.PI / 2 + 0.25) * 12;
      return (
        <path
          key={deg}
          d={`M50 44 L${c1x} ${c1y} L${tipX} ${tipY} L${c2x} ${c2y} Z`}
        />
      );
    })}
    {/* center stamens */}
    <line x1="50" y1="44" x2="48" y2="36" />
    <line x1="50" y1="44" x2="50" y2="34" />
    <line x1="50" y1="44" x2="52" y2="36" />
    <circle cx="50" cy="44" r="2" />
  </svg>
);

// ---------- SAKURA 櫻花 (ISFP) — 5-petal cherry ----------
F.sakura = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 56 Q56 70 54 96" />
    <path d="M55 78 Q66 76 68 92" />
    {/* 5 heart-notched petals */}
    {[0, 72, 144, 216, 288].map(deg => {
      const rad = (deg * Math.PI) / 180;
      const baseAngle = rad - Math.PI / 2;
      const cx = 50 + Math.cos(baseAngle) * 14;
      const cy = 44 + Math.sin(baseAngle) * 14;
      // notched-tip petal: outer arc with V notch at tip
      const tipL = `${50 + Math.cos(baseAngle - 0.22) * 22} ${44 + Math.sin(baseAngle - 0.22) * 22}`;
      const tipR = `${50 + Math.cos(baseAngle + 0.22) * 22} ${44 + Math.sin(baseAngle + 0.22) * 22}`;
      const notch = `${50 + Math.cos(baseAngle) * 18} ${44 + Math.sin(baseAngle) * 18}`;
      const side1 = `${50 + Math.cos(baseAngle - 0.55) * 8} ${44 + Math.sin(baseAngle - 0.55) * 8}`;
      const side2 = `${50 + Math.cos(baseAngle + 0.55) * 8} ${44 + Math.sin(baseAngle + 0.55) * 8}`;
      return (
        <path
          key={deg}
          d={`M50 44 Q${side1} ${tipL} Q${notch} ${tipR} Q${side2} 50 44 Z`}
        />
      );
    })}
    <circle cx="50" cy="44" r="3" />
    {/* falling petal */}
    <path d="M82 16 Q86 14 88 18 Q86 22 82 20 Z" />
  </svg>
);

// ---------- POPPY 罌粟 (ESTP) — wide 4-petal cup ----------
F.poppy = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 56 L52 96" />
    <path d="M52 78 Q42 74 38 88" />
    {/* 4 wide rounded petals */}
    <path d="M50 44 Q22 28 26 50 Q30 56 50 50 Z" />
    <path d="M50 44 Q78 28 74 50 Q70 56 50 50 Z" />
    <path d="M50 44 Q34 16 50 18 Q66 16 50 44 Z" />
    <path d="M50 50 Q40 60 50 56 Q60 60 50 50 Z" />
    {/* center capsule */}
    <circle cx="50" cy="46" r="4" />
    <line x1="46" y1="44" x2="54" y2="44" />
    <line x1="50" y1="42" x2="50" y2="50" />
  </svg>
);

// ---------- HIBISCUS 扶桑 (ESFP) — large flat 5-petal + long pistil ----------
F.hibiscus = (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 60 L50 96" />
    <path d="M50 82 Q40 78 36 92" />
    {/* 5 wide petals */}
    {[0, 72, 144, 216, 288].map(deg => {
      const rad = (deg * Math.PI) / 180;
      const baseAngle = rad - Math.PI / 2;
      const tipX = 50 + Math.cos(baseAngle) * 26;
      const tipY = 44 + Math.sin(baseAngle) * 26;
      const w1x = 50 + Math.cos(baseAngle - 0.45) * 22;
      const w1y = 44 + Math.sin(baseAngle - 0.45) * 22;
      const w2x = 50 + Math.cos(baseAngle + 0.45) * 22;
      const w2y = 44 + Math.sin(baseAngle + 0.45) * 22;
      return (
        <path
          key={deg}
          d={`M50 44 Q${w1x} ${w1y} ${tipX} ${tipY} Q${w2x} ${w2y} 50 44 Z`}
        />
      );
    })}
    {/* long protruding pistil */}
    <line x1="50" y1="44" x2="62" y2="22" />
    <circle cx="62" cy="22" r="2" />
    <line x1="60" y1="26" x2="62" y2="24" />
    <line x1="64" y1="20" x2="66" y2="18" />
    <circle cx="50" cy="44" r="2.5" />
  </svg>
);

window.Flower = function Flower({ name, className }) {
  return (
    <span className={className}>
      {F[name] || F.daisy}
    </span>
  );
};

window.FLOWER_SVGS = F;
