import React from "react";

/* ============================================================================
   EL ÇİZİMİ SVG KARAKTERLER  (emoji yerine)
   - Hepsi 100x100 viewBox, tabanları ~y95'te (kareye oturur)
   - Sevimli, yumuşak, tutarlı düz (flat) stil
   ========================================================================== */

const Svg = ({ children }) => (
  <svg viewBox="0 0 100 100" width="100%" height="100%"
       style={{ display: "block", overflow: "visible" }}>
    {children}
  </svg>
);

// ortak sevimli gözler + yanak
const Eyes = ({ x1 = 40, x2 = 60, y = 52, r = 3.4, blush }) => (
  <>
    <circle cx={x1} cy={y} r={r} fill="#2b2b2b" />
    <circle cx={x2} cy={y} r={r} fill="#2b2b2b" />
    <circle cx={x1 + 1} cy={y - 1} r={r * 0.35} fill="#fff" />
    <circle cx={x2 + 1} cy={y - 1} r={r * 0.35} fill="#fff" />
    {blush && (
      <>
        <ellipse cx={x1 - 6} cy={y + 6} rx="3.5" ry="2.3" fill="#ff9db1" opacity=".7" />
        <ellipse cx={x2 + 6} cy={y + 6} rx="3.5" ry="2.3" fill="#ff9db1" opacity=".7" />
      </>
    )}
  </>
);

/* ======================= HAYVANLAR ======================= */

const Inek = () => (
  <Svg>
    <ellipse cx="50" cy="60" rx="30" ry="24" fill="#fff" stroke="#d9d9d9" strokeWidth="2" />
    <path d="M30 48 q-8 4 -6 14 q6 4 12 -2 z" fill="#3a3330" />
    <path d="M70 66 q10 2 9 12 q-8 3 -13 -4 z" fill="#3a3330" />
    <rect x="30" y="80" width="6" height="12" rx="3" fill="#c9c9c9" />
    <rect x="64" y="80" width="6" height="12" rx="3" fill="#c9c9c9" />
    <ellipse cx="50" cy="66" rx="18" ry="14" fill="#fff" stroke="#e2e2e2" strokeWidth="2" />
    <ellipse cx="50" cy="72" rx="12" ry="9" fill="#ffc2cf" />
    <circle cx="45" cy="72" r="1.8" fill="#e58a9c" />
    <circle cx="55" cy="72" r="1.8" fill="#e58a9c" />
    <path d="M33 54 q-4 -6 2 -8" stroke="#3a3330" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M67 54 q4 -6 -2 -8" stroke="#3a3330" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Eyes x1="43" x2="57" y="60" blush />
  </Svg>
);

const Koyun = () => (
  <Svg>
    <circle cx="34" cy="58" r="12" fill="#f4f4f4" />
    <circle cx="66" cy="58" r="12" fill="#f4f4f4" />
    <circle cx="50" cy="48" r="14" fill="#f4f4f4" />
    <circle cx="40" cy="66" r="13" fill="#fbfbfb" />
    <circle cx="60" cy="66" r="13" fill="#fbfbfb" />
    <circle cx="50" cy="60" r="15" fill="#fff" />
    <rect x="40" y="82" width="5" height="11" rx="2.5" fill="#5b4a44" />
    <rect x="55" y="82" width="5" height="11" rx="2.5" fill="#5b4a44" />
    <ellipse cx="50" cy="62" rx="12" ry="13" fill="#5b4a44" />
    <path d="M38 58 q-6 -1 -6 6" stroke="#5b4a44" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M62 58 q6 -1 6 6" stroke="#5b4a44" strokeWidth="5" fill="none" strokeLinecap="round" />
    <Eyes x1="45" x2="55" y="60" r="3" blush />
    <path d="M46 68 q4 3 8 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
  </Svg>
);

const Tavuk = () => (
  <Svg>
    <path d="M45 30 q5 -8 10 0 q6 -6 8 3 q4 -3 4 4" fill="#e5484d" />
    <ellipse cx="52" cy="62" rx="22" ry="24" fill="#fff" stroke="#ececec" strokeWidth="2" />
    <path d="M30 60 q-10 4 -4 14 q8 2 10 -6 z" fill="#f7f7f7" />
    <path d="M52 60 l14 -3 -8 8 z" fill="#f4a11c" />
    <path d="M52 66 l14 2 -10 5 z" fill="#f4a11c" />
    <path d="M45 84 l-3 8 M52 86 l0 8 M59 84 l3 8" stroke="#f4a11c" strokeWidth="3" strokeLinecap="round" />
    <circle cx="52" cy="52" r="1" />
    <path d="M62 44 q4 -3 6 1" fill="#e5484d" />
    <Eyes x1="47" x2="57" y="52" r="3" blush />
    <path d="M50 60 l6 3 -6 3 z" fill="#f4a11c" />
  </Svg>
);

const Horoz = () => (
  <Svg>
    <path d="M74 50 q16 -6 10 16 q-6 14 -18 12 q10 -14 8 -28z" fill="#2f7d4f" />
    <path d="M78 54 q12 -2 6 14" stroke="#3fae6a" strokeWidth="3" fill="none" />
    <path d="M42 26 q5 -10 10 0 q6 -8 9 3 q5 -4 5 6" fill="#e5484d" />
    <ellipse cx="48" cy="60" rx="21" ry="23" fill="#a8471f" stroke="#8e3a17" strokeWidth="2" />
    <path d="M28 60 q-10 3 -5 13 q8 2 10 -6z" fill="#c15a2c" />
    <path d="M48 58 l14 -3 -8 8z" fill="#f4a11c" />
    <path d="M42 84 l-3 8 M55 84 l3 8" stroke="#f4a11c" strokeWidth="3" strokeLinecap="round" />
    <path d="M58 46 q4 4 -1 8" fill="#e5484d" />
    <Eyes x1="43" x2="53" y="52" r="3" />
    <path d="M46 60 l6 3 -6 3z" fill="#f4a11c" />
  </Svg>
);

const Domuz = () => (
  <Svg>
    <ellipse cx="50" cy="60" rx="28" ry="23" fill="#f6a8c0" stroke="#e888a6" strokeWidth="2" />
    <path d="M32 44 l6 8 -10 2z" fill="#f6a8c0" />
    <path d="M68 44 l-6 8 10 2z" fill="#f6a8c0" />
    <rect x="34" y="80" width="6" height="12" rx="3" fill="#efa0b8" />
    <rect x="60" y="80" width="6" height="12" rx="3" fill="#efa0b8" />
    <ellipse cx="50" cy="66" rx="12" ry="9" fill="#f28cab" />
    <ellipse cx="46" cy="66" rx="2" ry="3" fill="#c85e7e" />
    <ellipse cx="54" cy="66" rx="2" ry="3" fill="#c85e7e" />
    <path d="M78 58 q8 4 2 10" stroke="#e888a6" strokeWidth="3" fill="none" strokeLinecap="round" />
    <Eyes x1="43" x2="57" y="54" r="3" blush />
  </Svg>
);

const Ordek = () => (
  <Svg>
    <ellipse cx="48" cy="66" rx="26" ry="20" fill="#ffd646" stroke="#f0c020" strokeWidth="2" />
    <circle cx="66" cy="46" r="15" fill="#ffd646" stroke="#f0c020" strokeWidth="2" />
    <path d="M70 62 q14 2 12 12 q-8 3 -14 -6z" fill="#ffe27a" />
    <path d="M78 46 l14 3 -14 5z" fill="#f4820f" />
    <path d="M58 84 l-3 7 M66 84 l3 7" stroke="#f4820f" strokeWidth="3" strokeLinecap="round" />
    <Eyes x1="66" x2="66" y="44" r="3" />
    <ellipse cx="52" cy="62" rx="10" ry="12" fill="#ffe680" opacity=".6" />
  </Svg>
);

const Tavsan = () => (
  <Svg>
    <ellipse cx="40" cy="40" rx="7" ry="20" fill="#f2f2f2" transform="rotate(-12 40 40)" />
    <ellipse cx="60" cy="40" rx="7" ry="20" fill="#f2f2f2" transform="rotate(12 60 40)" />
    <ellipse cx="40" cy="40" rx="3" ry="13" fill="#ffb9cd" transform="rotate(-12 40 40)" />
    <ellipse cx="60" cy="40" rx="3" ry="13" fill="#ffb9cd" transform="rotate(12 60 40)" />
    <ellipse cx="50" cy="66" rx="22" ry="20" fill="#fafafa" stroke="#ececec" strokeWidth="2" />
    <circle cx="74" cy="72" r="7" fill="#fff" />
    <Eyes x1="43" x2="57" y="62" r="3.2" blush />
    <path d="M50 68 v3 M46 72 q4 3 8 0" stroke="#c98" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <ellipse cx="50" cy="70" rx="2.4" ry="1.8" fill="#ffb9cd" />
  </Svg>
);

const Keci = () => (
  <Svg>
    <ellipse cx="50" cy="62" rx="26" ry="20" fill="#efe7d8" stroke="#d9cdb8" strokeWidth="2" />
    <rect x="36" y="78" width="5" height="14" rx="2.5" fill="#b7a98f" />
    <rect x="59" y="78" width="5" height="14" rx="2.5" fill="#b7a98f" />
    <ellipse cx="50" cy="58" rx="15" ry="15" fill="#f6f0e4" />
    <path d="M40 46 q-6 -10 -1 -16" stroke="#c9a36a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M60 46 q6 -10 1 -16" stroke="#c9a36a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M34 52 q-8 0 -8 6" stroke="#e6ddcc" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M66 52 q8 0 8 6" stroke="#e6ddcc" strokeWidth="5" fill="none" strokeLinecap="round" />
    <Eyes x1="44" x2="56" y="56" r="3" blush />
    <ellipse cx="50" cy="64" rx="4" ry="3" fill="#d8b48a" />
    <path d="M47 70 q3 8 6 0" fill="#efe7d8" stroke="#d9cdb8" strokeWidth="1.5" />
  </Svg>
);

const Hindi = () => (
  <Svg>
    <g>
      {[-40,-25,-10,10,25,40].map((a,i)=>(
        <ellipse key={i} cx="50" cy="52" rx="6" ry="26" fill={["#c15a2c","#e08a3c","#d97030"][i%3]}
          transform={`rotate(${a} 50 60)`} />
      ))}
    </g>
    <ellipse cx="50" cy="66" rx="19" ry="18" fill="#7a4a2b" stroke="#623a20" strokeWidth="2" />
    <circle cx="50" cy="54" r="10" fill="#8a5636" />
    <path d="M50 56 l6 3 -6 3z" fill="#f4a11c" />
    <path d="M50 60 q3 6 -3 8" stroke="#e5484d" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M46 82 l-2 8 M54 82 l2 8" stroke="#f4a11c" strokeWidth="3" strokeLinecap="round" />
    <Eyes x1="46" x2="54" y="52" r="2.6" />
  </Svg>
);

const At = () => (
  <Svg>
    <ellipse cx="46" cy="62" rx="27" ry="19" fill="#a86b3c" stroke="#8f5730" strokeWidth="2" />
    <path d="M66 50 q16 -8 16 10 l-4 12 q-10 2 -12 -8z" fill="#a86b3c" stroke="#8f5730" strokeWidth="2" />
    <path d="M78 54 l8 -2 -3 8z" fill="#c98b57" />
    <path d="M64 44 q4 -10 12 -8 q-4 6 -2 12z" fill="#5a3a22" />
    <rect x="34" y="78" width="6" height="14" rx="3" fill="#8f5730" />
    <rect x="52" y="78" width="6" height="14" rx="3" fill="#8f5730" />
    <path d="M28 56 q-8 4 -6 20" stroke="#5a3a22" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Eyes x1="74" x2="74" y="52" r="2.8" />
    <ellipse cx="80" cy="60" rx="3" ry="2" fill="#734526" />
  </Svg>
);

const Kaz = () => (
  <Svg>
    <ellipse cx="46" cy="66" rx="26" ry="19" fill="#fff" stroke="#eaeaea" strokeWidth="2" />
    <path d="M60 30 q14 -2 10 22 q-2 12 -8 14 q-8 -18 -2 -36z" fill="#fff" stroke="#eaeaea" strokeWidth="2" />
    <path d="M60 34 l14 2 -12 6z" fill="#f4820f" />
    <path d="M56 84 l-3 7 M64 84 l3 7" stroke="#f4820f" strokeWidth="3" strokeLinecap="round" />
    <Eyes x1="64" x2="64" y="34" r="2.6" />
    <ellipse cx="46" cy="64" rx="12" ry="13" fill="#f4f4f4" opacity=".7" />
  </Svg>
);

const AriKovani = () => (
  <Svg>
    <ellipse cx="50" cy="88" rx="16" ry="4" fill="#000" opacity=".08" />
    <ellipse cx="42" cy="30" rx="10" ry="8" fill="#ffd646" />
    <ellipse cx="42" cy="30" rx="10" ry="8" fill="none" />
    <path d="M36 28 q6 -4 12 0 M35 33 q7 -4 14 0" stroke="#3a3330" strokeWidth="2.5" fill="none" />
    <ellipse cx="30" cy="24" rx="6" ry="4" fill="#cfe8ff" opacity=".8" />
    <ellipse cx="54" cy="24" rx="6" ry="4" fill="#cfe8ff" opacity=".8" />
    <Eyes x1="39" x2="45" y="29" r="1.8" />
    <g>
      <ellipse cx="52" cy="66" rx="24" ry="26" fill="#e6a94a" />
      {[52,62,72,82].map((y,i)=>(
        <path key={i} d={`M28 ${y} q24 8 48 0`} stroke="#c98a2f" strokeWidth="4" fill="none" />
      ))}
      <ellipse cx="52" cy="74" rx="6" ry="7" fill="#5a3a22" />
    </g>
  </Svg>
);

/* ======================= AĞAÇ & BİTKİ ======================= */

const Agac = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="20" ry="5" fill="#000" opacity=".1" />
    <rect x="45" y="60" width="10" height="30" rx="4" fill="#8a5a2b" />
    <circle cx="38" cy="46" r="18" fill="#5fae3f" />
    <circle cx="62" cy="46" r="18" fill="#57a337" />
    <circle cx="50" cy="34" r="20" fill="#6cbf47" />
    <circle cx="50" cy="48" r="17" fill="#63b53f" />
    <circle cx="44" cy="40" r="4" fill="#8fd35a" opacity=".6" />
  </Svg>
);

const Cam = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="16" ry="4" fill="#000" opacity=".1" />
    <rect x="46" y="74" width="8" height="16" rx="3" fill="#8a5a2b" />
    <path d="M50 16 l18 30 h-36z" fill="#3f8f4f" />
    <path d="M50 34 l20 30 h-40z" fill="#379145" />
    <path d="M50 52 l22 26 h-44z" fill="#2f7d3f" />
    <circle cx="50" cy="20" r="3" fill="#ffe27a" />
  </Svg>
);

const Cali = () => (
  <Svg>
    <ellipse cx="50" cy="88" rx="20" ry="4" fill="#000" opacity=".08" />
    <circle cx="36" cy="66" r="15" fill="#5fae3f" />
    <circle cx="64" cy="66" r="15" fill="#57a337" />
    <circle cx="50" cy="58" r="17" fill="#6cbf47" />
    <circle cx="43" cy="60" r="3" fill="#ff6b8a" />
    <circle cx="58" cy="64" r="3" fill="#ffd646" />
  </Svg>
);

const Bugday = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="16" ry="4" fill="#000" opacity=".08" />
    {[-10,0,10].map((dx,i)=>(
      <g key={i} transform={`translate(${dx} 0)`}>
        <rect x="49" y="46" width="2.5" height="44" fill="#c9a13a" />
        <g fill="#e6c04a">
          {[0,8,16,24].map((dy,j)=>(
            <g key={j}>
              <ellipse cx="46" cy={48+dy} rx="4" ry="6" transform={`rotate(-25 46 ${48+dy})`} />
              <ellipse cx="54" cy={48+dy} rx="4" ry="6" transform={`rotate(25 54 ${48+dy})`} />
            </g>
          ))}
        </g>
      </g>
    ))}
    <path d="M40 86 q10 6 20 0" stroke="#a5812c" strokeWidth="3" fill="none" />
  </Svg>
);

const Mantar = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="14" ry="3" fill="#000" opacity=".08" />
    <path d="M40 66 q0 -6 20 0 v14 q-10 6 -20 0z" fill="#f4ece0" />
    <path d="M24 62 q26 -30 52 0 q-26 12 -52 0z" fill="#e5484d" />
    <circle cx="38" cy="54" r="4" fill="#fff" />
    <circle cx="58" cy="52" r="5" fill="#fff" />
    <circle cx="50" cy="60" r="3" fill="#fff" />
    <Eyes x1="45" x2="55" y="74" r="2.4" blush />
  </Svg>
);

const Kaktus = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="16" ry="4" fill="#000" opacity=".08" />
    <rect x="38" y="82" width="24" height="8" rx="3" fill="#c98b57" />
    <rect x="42" y="30" width="16" height="56" rx="8" fill="#4fa15a" />
    <path d="M42 56 q-12 0 -12 -12 v-6" stroke="#4fa15a" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M58 50 q12 0 12 -12 v-4" stroke="#4fa15a" strokeWidth="9" fill="none" strokeLinecap="round" />
    <circle cx="50" cy="30" r="5" fill="#ff8fb0" />
    <g stroke="#3c7d47" strokeWidth="1.2">
      <path d="M50 40 v4 M50 54 v4 M50 68 v4" /></g>
    <Eyes x1="46" x2="54" y="60" r="2.4" blush />
  </Svg>
);

const Yonca = () => (
  <Svg>
    <rect x="49" y="60" width="3" height="30" rx="1.5" fill="#3c8d3f" />
    {[[42,54,-45],[58,54,45],[42,66,-135],[58,66,135]].map(([x,y,r],i)=>(
      <path key={i} d="M0 0 q-9 -9 0 -16 q9 7 0 16z" fill="#4fb055"
        transform={`translate(${x} ${y}) rotate(${r})`} />
    ))}
    <circle cx="50" cy="60" r="3" fill="#3c8d3f" />
  </Svg>
);

const Bambu = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="14" ry="3" fill="#000" opacity=".08" />
    {[42,50,58].map((x,i)=>(
      <g key={i}>
        <rect x={x-3} y={18+i*4} width="6" height={70-i*4} rx="2" fill="#6bbf4a" />
        {[0,1,2,3].map(j=>(
          <rect key={j} x={x-4} y={24+i*4+j*16} width="8" height="3" rx="1.5" fill="#4f9a35" />
        ))}
      </g>
    ))}
    <path d="M42 22 q-14 -6 -20 -16 q16 2 24 12z" fill="#7ecf5a" />
    <path d="M58 26 q14 -6 20 -16 q-16 2 -24 12z" fill="#7ecf5a" />
  </Svg>
);

const Palmiye = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="16" ry="4" fill="#000" opacity=".1" />
    <path d="M46 88 q-4 -30 8 -50" stroke="#a5713f" strokeWidth="9" fill="none" strokeLinecap="round" />
    {[[-70],[ -35],[0],[35],[70]].map(([r],i)=>(
      <path key={i} d="M0 0 q22 -6 34 6 q-20 -2 -34 4z" fill={i%2?"#4fa15a":"#5cb466"}
        transform={`translate(54 38) rotate(${r})`} />
    ))}
    <circle cx="50" cy="42" r="4" fill="#8a5a2b" />
    <circle cx="56" cy="46" r="4" fill="#8a5a2b" />
  </Svg>
);

const ElmaAgaci = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="20" ry="5" fill="#000" opacity=".1" />
    <rect x="45" y="60" width="10" height="30" rx="4" fill="#8a5a2b" />
    <circle cx="38" cy="46" r="18" fill="#57a337" />
    <circle cx="62" cy="46" r="18" fill="#5fae3f" />
    <circle cx="50" cy="34" r="19" fill="#6cbf47" />
    <circle cx="40" cy="40" r="5" fill="#e5484d" />
    <circle cx="60" cy="38" r="5" fill="#e5484d" />
    <circle cx="52" cy="52" r="5" fill="#e5484d" />
    <circle cx="38" cy="38" r="1.6" fill="#ffb3bf" />
  </Svg>
);

/* ======================= ÇİÇEKLER ======================= */

const flowerStem = (
  <>
    <rect x="48.5" y="56" width="3" height="34" rx="1.5" fill="#3c8d3f" />
    <path d="M50 74 q-10 -2 -12 -10 q10 0 12 6z" fill="#4fb055" />
    <path d="M50 66 q10 -2 12 -10 q-10 0 -12 6z" fill="#4fb055" />
  </>
);

const Aycicegi = () => (
  <Svg>
    {flowerStem}
    <g>{Array.from({length:12}).map((_,i)=>(
      <ellipse key={i} cx="50" cy="30" rx="5" ry="12" fill="#ffce3a"
        transform={`rotate(${i*30} 50 44)`} />
    ))}</g>
    <circle cx="50" cy="44" r="11" fill="#8a5a2b" />
    <Eyes x1="46" x2="54" y="44" r="2.4" blush />
  </Svg>
);

const Papatya = () => (
  <Svg>
    {flowerStem}
    <g>{Array.from({length:10}).map((_,i)=>(
      <ellipse key={i} cx="50" cy="30" rx="4.5" ry="11" fill="#fff" stroke="#eee" strokeWidth="1"
        transform={`rotate(${i*36} 50 44)`} />
    ))}</g>
    <circle cx="50" cy="44" r="9" fill="#ffce3a" />
    <Eyes x1="47" x2="53" y="44" r="2" blush />
  </Svg>
);

const Gulcicek = () => (
  <Svg>
    {flowerStem}
    <circle cx="50" cy="40" r="15" fill="#e5484d" />
    <path d="M50 40 m-9 0 a9 9 0 1 0 18 0" fill="none" stroke="#c33641" strokeWidth="2.5" />
    <path d="M50 40 m-5 0 a5 5 0 1 0 10 0" fill="none" stroke="#c33641" strokeWidth="2.5" />
    <path d="M42 30 q8 -6 16 0" stroke="#c33641" strokeWidth="2.5" fill="none" />
  </Svg>
);

const Lale = () => (
  <Svg>
    {flowerStem}
    <path d="M38 44 q0 -22 12 -24 q12 2 12 24 q-12 8 -24 0z" fill="#ff6b8a" />
    <path d="M50 20 v22 M40 42 q4 -14 10 -20 M60 42 q-4 -14 -10 -20"
      stroke="#e2527190" strokeWidth="2" fill="none" />
  </Svg>
);

const Saksi = () => (
  <Svg>
    <path d="M36 66 h28 l-4 22 h-20z" fill="#c9713f" />
    <rect x="34" y="60" width="32" height="8" rx="3" fill="#d97f4c" />
    <path d="M50 60 q-14 -4 -14 -20 q12 2 14 14z" fill="#4fa15a" />
    <path d="M50 60 q14 -4 14 -20 q-12 2 -14 14z" fill="#5cb466" />
    <path d="M50 58 v-24 q-6 4 -6 10" fill="#57a337" />
    <circle cx="42" cy="34" r="4" fill="#ff8fb0" />
    <circle cx="58" cy="36" r="4" fill="#ffce3a" />
  </Svg>
);

const Sakura = () => (
  <Svg>
    <path d="M52 90 q-6 -28 -18 -40" stroke="#8a5a2b" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M50 66 q4 -16 14 -24" stroke="#8a5a2b" strokeWidth="3" fill="none" strokeLinecap="round" />
    {[[34,48],[48,36],[64,42],[40,64],[60,60]].map(([x,y],i)=>(
      <g key={i}>{Array.from({length:5}).map((_,j)=>(
        <circle key={j} cx={x+Math.cos(j*1.256)*5} cy={y+Math.sin(j*1.256)*5} r="3.4" fill="#ffb7d5" />
      ))}<circle cx={x} cy={y} r="2" fill="#ff7fae" /></g>
    ))}
  </Svg>
);

const Hibiskus = () => (
  <Svg>
    {flowerStem}
    <g>{Array.from({length:5}).map((_,i)=>(
      <ellipse key={i} cx="50" cy="28" rx="8" ry="13" fill="#ff5470"
        transform={`rotate(${i*72} 50 42)`} />
    ))}</g>
    <circle cx="50" cy="42" r="6" fill="#ffce3a" />
    <rect x="49" y="40" width="2" height="14" fill="#ffb703" />
    <circle cx="50" cy="55" r="2" fill="#ffb703" />
  </Svg>
);

const Buket = () => (
  <Svg>
    <path d="M40 60 l-6 28 h32 l-6 -28z" fill="#e6c78a" />
    <path d="M34 88 h32" stroke="#c9a96a" strokeWidth="3" />
    <circle cx="40" cy="44" r="9" fill="#ff6b8a" />
    <circle cx="60" cy="44" r="9" fill="#ffce3a" />
    <circle cx="50" cy="34" r="9" fill="#8a6bff" />
    <circle cx="40" cy="44" r="3" fill="#fff" opacity=".7" />
    <circle cx="60" cy="44" r="3" fill="#fff" opacity=".7" />
    <circle cx="50" cy="34" r="3" fill="#fff" opacity=".7" />
    <path d="M44 58 l-2 -12 M56 58 l2 -12" stroke="#4fa15a" strokeWidth="3" />
  </Svg>
);

/* ======================= YAPILAR ======================= */

const Cit = () => (
  <Svg>
    <g fill="#fbfbfb" stroke="#e0e0e0" strokeWidth="1.5">
      {[26,46,66].map((x,i)=>(
        <path key={i} d={`M${x} 46 h9 v34 h-9z M${x} 46 l4.5 -8 l4.5 8`} />
      ))}
      <rect x="20" y="56" width="60" height="6" rx="2" />
      <rect x="20" y="70" width="60" height="6" rx="2" />
    </g>
  </Svg>
);

const Tabela = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="10" ry="3" fill="#000" opacity=".1" />
    <rect x="47" y="48" width="6" height="42" rx="2" fill="#8a5a2b" />
    <rect x="26" y="36" width="48" height="24" rx="4" fill="#b5793f" stroke="#8a5a2b" strokeWidth="2" />
    <path d="M34 44 h32 M34 50 h24" stroke="#7a4e26" strokeWidth="2.5" strokeLinecap="round" />
  </Svg>
);

const Korkuluk = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="12" ry="3" fill="#000" opacity=".1" />
    <rect x="47" y="40" width="6" height="50" fill="#8a5a2b" />
    <rect x="28" y="52" width="44" height="5" rx="2" fill="#8a5a2b" />
    <circle cx="50" cy="34" r="13" fill="#e6b25a" />
    <path d="M37 30 q13 -14 26 0z" fill="#7a4e26" />
    <rect x="30" y="28" width="40" height="5" fill="#5a3a1c" />
    <path d="M42 34 l4 4 M58 34 l-4 4" stroke="#5a3a1c" strokeWidth="2" />
    <path d="M44 40 q6 4 12 0" stroke="#5a3a1c" strokeWidth="2" fill="none" />
    <path d="M30 52 l-6 6 M70 52 l6 6" stroke="#c9a13a" strokeWidth="3" />
  </Svg>
);

const PostaKutusu = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="10" ry="3" fill="#000" opacity=".1" />
    <rect x="47" y="58" width="6" height="32" fill="#8a5a2b" />
    <path d="M34 48 q0 -14 16 -14 q16 0 16 14 v16 h-32z" fill="#e5484d" />
    <rect x="34" y="58" width="32" height="8" fill="#c33641" />
    <rect x="38" y="52" width="12" height="4" rx="1" fill="#3a2a2a" />
    <rect x="66" y="44" width="4" height="14" fill="#c9a13a" />
    <rect x="66" y="44" width="10" height="7" fill="#ffce3a" />
  </Svg>
);

const Traktor = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="26" ry="4" fill="#000" opacity=".1" />
    <rect x="24" y="52" width="34" height="18" rx="4" fill="#4f9a35" />
    <path d="M52 52 h14 l4 12 h-18z" fill="#5fae3f" />
    <rect x="55" y="38" width="14" height="16" rx="3" fill="#8fd35a" opacity=".8" />
    <rect x="55" y="38" width="14" height="16" rx="3" fill="none" stroke="#4f9a35" strokeWidth="2" />
    <rect x="24" y="46" width="6" height="8" fill="#3c7d28" />
    <circle cx="66" cy="74" r="14" fill="#3a3330" />
    <circle cx="66" cy="74" r="6" fill="#c9c9c9" />
    <circle cx="34" cy="76" r="9" fill="#3a3330" />
    <circle cx="34" cy="76" r="4" fill="#c9c9c9" />
  </Svg>
);

const Cadir = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="30" ry="4" fill="#000" opacity=".1" />
    <path d="M50 26 l30 60 h-60z" fill="#e88a3c" />
    <path d="M50 26 l-8 60 h-20z" fill="#d97030" />
    <path d="M50 40 l14 46 h-28z" fill="#f4ece0" />
    <path d="M50 40 v46" stroke="#d97030" strokeWidth="2" />
    <path d="M50 24 v-6 l6 4z" fill="#e5484d" />
  </Svg>
);

const Fener = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="10" ry="3" fill="#000" opacity=".1" />
    <rect x="46" y="26" width="8" height="8" rx="2" fill="#5a3a1c" />
    <path d="M50 20 v6" stroke="#5a3a1c" strokeWidth="2" />
    <path d="M38 40 q0 -8 12 -8 q12 0 12 8 v34 q0 8 -12 8 q-12 0 -12 -8z" fill="#e5484d" />
    <ellipse cx="50" cy="57" rx="9" ry="12" fill="#ffe27a" />
    <ellipse cx="50" cy="57" rx="4" ry="7" fill="#fff6c9" />
    <rect x="38" y="74" width="24" height="6" rx="2" fill="#c33641" />
    <rect x="40" y="34" width="20" height="5" rx="2" fill="#c33641" />
  </Svg>
);

const Cesme = () => (
  <Svg>
    <ellipse cx="50" cy="82" rx="30" ry="10" fill="#7cc4f0" stroke="#5aa9db" strokeWidth="2" />
    <ellipse cx="50" cy="80" rx="26" ry="7" fill="#a7dbff" />
    <rect x="44" y="46" width="12" height="30" rx="3" fill="#cdd6dd" />
    <ellipse cx="50" cy="46" rx="12" ry="4" fill="#e2e8ec" />
    <path d="M50 46 q-8 6 -10 16 M50 46 q8 6 10 16" stroke="#a7dbff" strokeWidth="3" fill="none" strokeLinecap="round" />
    <circle cx="50" cy="40" r="4" fill="#cfeaff" />
    <ellipse cx="42" cy="82" rx="3" ry="1.5" fill="#fff" opacity=".7" />
  </Svg>
);

const Ahir = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="30" ry="4" fill="#000" opacity=".1" />
    <rect x="26" y="52" width="48" height="36" fill="#d0472f" />
    <path d="M22 52 l28 -24 l28 24z" fill="#b03a26" />
    <path d="M22 52 l28 -24 l28 24z" fill="none" stroke="#8f2f1f" strokeWidth="2" />
    <rect x="42" y="62" width="16" height="26" fill="#f4ece0" />
    <path d="M42 62 l16 26 M58 62 l-16 26" stroke="#d0472f" strokeWidth="2.5" />
    <path d="M40 40 h20 M50 40 v-8 h6" stroke="#f4ece0" strokeWidth="2" fill="none" />
    <rect x="46" y="34" width="8" height="8" fill="#f4ece0" opacity=".9" />
  </Svg>
);

const Kulube = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="30" ry="4" fill="#000" opacity=".1" />
    <rect x="28" y="54" width="44" height="34" fill="#b5793f" />
    {[58,66,74,82].map((y,i)=>(<line key={i} x1="28" y1={y} x2="72" y2={y} stroke="#9a6432" strokeWidth="1.5" />))}
    <path d="M24 54 l26 -22 l26 22z" fill="#7a4e26" />
    <rect x="44" y="66" width="12" height="22" fill="#5a3a1c" />
    <rect x="33" y="60" width="9" height="9" fill="#ffe27a" />
    <rect x="58" y="60" width="9" height="9" fill="#ffe27a" />
  </Svg>
);

const Ev = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="32" ry="4" fill="#000" opacity=".1" />
    <rect x="28" y="52" width="44" height="36" fill="#f4ece0" />
    <path d="M22 52 l28 -22 l28 22z" fill="#d0472f" />
    <rect x="60" y="30" width="8" height="14" fill="#b03a26" />
    <rect x="44" y="66" width="14" height="22" rx="1" fill="#8a5a2b" />
    <circle cx="54" cy="77" r="1.4" fill="#ffce3a" />
    <rect x="32" y="60" width="10" height="10" rx="1" fill="#8fd3ff" stroke="#fff" strokeWidth="2" />
    <rect x="60" y="60" width="8" height="10" rx="1" fill="#8fd3ff" stroke="#fff" strokeWidth="2" />
  </Svg>
);

const Kule = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="22" ry="4" fill="#000" opacity=".1" />
    <path d="M40 90 l-4 -40 M60 90 l4 -40" stroke="#8a5a2b" strokeWidth="4" strokeLinecap="round" />
    <path d="M40 74 l20 -12 M40 62 l20 12" stroke="#8a5a2b" strokeWidth="2.5" />
    <path d="M32 50 h36 l-4 24 h-28z" fill="#6c8ea0" />
    <path d="M30 50 l20 -16 l20 16z" fill="#4f6f80" />
    <rect x="46" y="30" width="8" height="6" fill="#4f6f80" />
    <path d="M50 30 v-6 l6 3z" fill="#e5484d" />
  </Svg>
);

/* ======================= DOĞA & SÜS ======================= */

const Kaya = () => (
  <Svg>
    <ellipse cx="50" cy="86" rx="24" ry="5" fill="#000" opacity=".1" />
    <path d="M26 78 q-4 -30 20 -34 q28 -2 30 22 q2 14 -10 16z" fill="#a8adb4" stroke="#8f959c" strokeWidth="2" />
    <path d="M40 52 q10 -6 20 2" stroke="#c3c8ce" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M34 66 q8 4 14 -2" stroke="#8f959c" strokeWidth="2" fill="none" />
    <ellipse cx="60" cy="76" rx="10" ry="4" fill="#6cbf47" opacity=".5" />
  </Svg>
);

const Kutuk = () => (
  <Svg>
    <ellipse cx="50" cy="88" rx="22" ry="4" fill="#000" opacity=".1" />
    <rect x="30" y="52" width="40" height="30" rx="6" fill="#a5713f" />
    <ellipse cx="50" cy="52" rx="20" ry="7" fill="#c9944f" />
    <ellipse cx="50" cy="52" rx="13" ry="4.5" fill="#b5793f" />
    <ellipse cx="50" cy="52" rx="6" ry="2.2" fill="#9a6432" />
    <path d="M30 62 h40 M30 72 h40" stroke="#8a5a2b" strokeWidth="1.5" opacity=".6" />
    <path d="M72 60 q10 -2 8 8 q-6 2 -10 -4z" fill="#5fae3f" />
  </Svg>
);

const Nilufer = () => (
  <Svg>
    <ellipse cx="50" cy="72" rx="34" ry="16" fill="#7cc4f0" opacity=".85" />
    <ellipse cx="50" cy="70" rx="28" ry="12" fill="#a7dbff" opacity=".7" />
    <path d="M30 70 a14 14 0 1 1 20 6 z" fill="#4fa15a" transform="rotate(20 40 72)" />
    <g transform="translate(58 64)">
      {Array.from({length:8}).map((_,i)=>(
        <ellipse key={i} cx="0" cy="-6" rx="3.4" ry="7" fill="#ff8fb0" transform={`rotate(${i*45} 0 0)`} />
      ))}
      <circle cx="0" cy="0" r="4" fill="#ffce3a" />
    </g>
    <ellipse cx="36" cy="76" rx="4" ry="1.6" fill="#fff" opacity=".6" />
  </Svg>
);

const Kampatesi = () => (
  <Svg>
    <ellipse cx="50" cy="86" rx="20" ry="4" fill="#000" opacity=".1" />
    <path d="M30 82 l40 -12 M32 74 l38 14" stroke="#8a5a2b" strokeWidth="5" strokeLinecap="round" />
    <path d="M50 40 q12 12 8 26 q-2 8 -8 10 q-6 -2 -8 -10 q-4 -14 8 -26z" fill="#ff8a1e" />
    <path d="M50 52 q6 8 4 16 q-1 5 -4 6 q-3 -1 -4 -6 q-2 -8 4 -16z" fill="#ffce3a" />
    <circle cx="66" cy="42" r="2" fill="#ffce3a" opacity=".8" />
    <circle cx="36" cy="48" r="1.6" fill="#ff8a1e" opacity=".8" />
  </Svg>
);

const Flamingo = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="12" ry="3" fill="#000" opacity=".1" />
    <path d="M50 88 v-20" stroke="#f0a0b8" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="52" cy="60" rx="18" ry="13" fill="#ff9db8" />
    <path d="M60 56 q10 -20 2 -34 q-8 6 -4 18" stroke="#ff9db8" strokeWidth="6" fill="none" strokeLinecap="round" />
    <circle cx="58" cy="24" r="7" fill="#ff9db8" />
    <path d="M62 24 l10 4 -10 3z" fill="#2b2b2b" />
    <path d="M64 26 l6 2 -6 1z" fill="#f4820f" />
    <circle cx="57" cy="22" r="1.6" fill="#2b2b2b" />
    <path d="M40 60 q-8 4 -4 12 q6 -2 8 -8z" fill="#ffb7cd" />
  </Svg>
);

const Karadam = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="22" ry="4" fill="#000" opacity=".1" />
    <circle cx="50" cy="70" r="20" fill="#fff" stroke="#e6eef4" strokeWidth="2" />
    <circle cx="50" cy="42" r="14" fill="#fff" stroke="#e6eef4" strokeWidth="2" />
    <path d="M36 30 h28 l-2 -8 h-24z" fill="#2b2b2b" />
    <rect x="34" y="28" width="32" height="4" fill="#2b2b2b" />
    <circle cx="45" cy="40" r="2" fill="#2b2b2b" />
    <circle cx="55" cy="40" r="2" fill="#2b2b2b" />
    <path d="M50 44 l8 2 -8 2z" fill="#f4820f" />
    <circle cx="50" cy="64" r="2" fill="#2b2b2b" />
    <circle cx="50" cy="74" r="2" fill="#2b2b2b" />
    <path d="M44 48 q6 4 12 0" stroke="#2b2b2b" strokeWidth="1.5" fill="none" />
  </Svg>
);

const Gokkusagi = () => (
  <Svg>
    {["#e5484d","#f4820f","#ffce3a","#4fa15a","#3b82f6","#8a6bff"].map((c,i)=>(
      <path key={i} d={`M${18+i*3} 80 a${32-i*3} ${32-i*3} 0 0 1 ${(32-i*3)*2} 0`}
        fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" />
    ))}
    <circle cx="24" cy="80" r="7" fill="#fff" />
    <circle cx="30" cy="82" r="6" fill="#fff" />
    <circle cx="76" cy="80" r="7" fill="#fff" />
    <circle cx="70" cy="82" r="6" fill="#fff" />
  </Svg>
);

const Yildiz = () => (
  <Svg>
    <g transform="translate(50 46)">
      <path d="M0 -26 L7 -8 L26 -8 L11 4 L17 22 L0 11 L-17 22 L-11 4 L-26 -8 L-7 -8 Z"
        fill="#ffd646" stroke="#f0be2a" strokeWidth="2" />
      <Eyes x1="-5" x2="5" y="0" r="2.4" blush />
      <path d="M-4 6 q4 3 8 0" stroke="#c98a2f" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </g>
    <circle cx="26" cy="30" r="2" fill="#fff" opacity=".8" />
    <circle cx="74" cy="34" r="1.6" fill="#fff" opacity=".8" />
  </Svg>
);

/* ======================= EKİN OLGUN ======================= */

const Havuc = () => (
  <Svg>
    <path d="M42 44 q8 -20 16 0z" fill="#4fa15a" />
    <path d="M50 44 v-22 M44 44 q-2 -14 -8 -18 M56 44 q2 -14 8 -18" stroke="#4fa15a" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M40 46 q10 -6 20 0 l-8 40 q-2 4 -4 0z" fill="#f4820f" />
    <path d="M44 54 h12 M45 64 h10 M47 74 h6" stroke="#d96b0f" strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);

const Misir = () => (
  <Svg>
    <path d="M40 40 q-14 -6 -16 -24 q14 4 18 18z" fill="#5fae3f" />
    <path d="M60 40 q14 -6 16 -24 q-14 4 -18 18z" fill="#4fa15a" />
    <path d="M38 40 q12 -8 24 0 l-4 40 q-8 6 -16 0z" fill="#ffce3a" />
    <g fill="#e6a91e">
      {[46,54,62,70].map(y=>[42,48,54,58].map((x,i)=>(
        <circle key={`${x}${y}`} cx={x} cy={y} r="2.2" />
      )))}
    </g>
    <path d="M50 40 q6 -8 4 -18" stroke="#f4ece0" strokeWidth="2" fill="none" />
  </Svg>
);

const Cilek = () => (
  <Svg>
    <path d="M40 42 q10 -4 20 0 q-2 -10 -10 -12 q-8 2 -10 12z" fill="#4fa15a" />
    <path d="M50 30 v-8 M44 32 l-4 -6 M56 32 l4 -6" stroke="#4fa15a" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M36 46 q14 -8 28 0 q0 24 -14 34 q-14 -10 -14 -34z" fill="#e5484d" />
    <g fill="#ffe27a">
      {[[44,52],[56,52],[50,58],[42,64],[58,64],[50,70]].map(([x,y],i)=>(
        <ellipse key={i} cx={x} cy={y} rx="1.6" ry="2.4" transform={`rotate(20 ${x} ${y})`} />
      ))}
    </g>
  </Svg>
);

const Domates = () => (
  <Svg>
    <ellipse cx="50" cy="60" rx="24" ry="21" fill="#e5484d" />
    <path d="M50 60 q-14 -10 -8 -22 M50 60 q14 -10 8 -22" stroke="#c33641" strokeWidth="2" fill="none" opacity=".5" />
    <g fill="#4fa15a">
      <path d="M50 40 l-8 -6 -2 8z" /><path d="M50 40 l8 -6 2 8z" />
      <path d="M50 40 l-10 2 4 6z" /><path d="M50 40 l10 2 -4 6z" />
    </g>
    <rect x="48" y="30" width="4" height="8" rx="2" fill="#3c8d3f" />
    <ellipse cx="42" cy="54" rx="5" ry="7" fill="#fff" opacity=".25" />
  </Svg>
);

const Karpuz = () => (
  <Svg>
    <ellipse cx="50" cy="62" rx="27" ry="23" fill="#4fa15a" />
    <path d="M30 54 q20 -14 40 0 M28 64 q22 -10 44 0 M32 74 q18 -8 36 0"
      stroke="#2f7d3f" strokeWidth="4" fill="none" />
    <path d="M40 40 q6 -8 4 -14" stroke="#3c8d3f" strokeWidth="3" fill="none" strokeLinecap="round" />
    <ellipse cx="60" cy="58" rx="9" ry="12" fill="#e5484d" opacity=".9" />
    <ellipse cx="60" cy="58" rx="9" ry="12" fill="none" stroke="#fff" strokeWidth="1.5" />
    <circle cx="58" cy="54" r="1" fill="#2b2b2b" />
    <circle cx="62" cy="60" r="1" fill="#2b2b2b" />
  </Svg>
);

/* ======================= FİDE / FİLİZ (ortak büyüme) ======================= */

const Fide = () => (
  <Svg>
    <path d="M50 88 v-20" stroke="#6cbf47" strokeWidth="3" strokeLinecap="round" />
    <path d="M50 74 q-10 -2 -12 -12 q10 0 12 6z" fill="#7ecf5a" />
    <path d="M50 70 q10 -2 12 -12 q-10 0 -12 6z" fill="#6cbf47" />
    <ellipse cx="50" cy="90" rx="8" ry="2.5" fill="#000" opacity=".1" />
  </Svg>
);

const Filiz = () => (
  <Svg>
    <ellipse cx="50" cy="90" rx="12" ry="3" fill="#000" opacity=".1" />
    <path d="M50 88 v-34" stroke="#4fa15a" strokeWidth="4" strokeLinecap="round" />
    <path d="M50 70 q-16 -2 -18 -16 q16 -2 18 8z" fill="#6cbf47" />
    <path d="M50 62 q16 -2 18 -16 q-16 -2 -18 8z" fill="#5fae3f" />
    <path d="M50 54 q-10 -2 -10 -12 q10 0 10 8z" fill="#7ecf5a" />
    <circle cx="50" cy="46" r="4" fill="#ffce3a" opacity=".8" />
  </Svg>
);

/* ======================= HOMESTEAD (dekoratif) ======================= */

export const Homestead = () => (
  <svg viewBox="0 0 200 90" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
    {/* buğday demeti */}
    <g transform="translate(30 70)">
      <path d="M-8 0 q8 -30 0 -34 M0 0 q0 -34 0 -38 M8 0 q-8 -30 0 -34" stroke="#e6c04a" strokeWidth="4" fill="none" />
      <path d="M-12 2 h24" stroke="#a5812c" strokeWidth="3" />
    </g>
    {/* çiftlik evi/ahır */}
    <g transform="translate(100 20)">
      <ellipse cx="0" cy="70" rx="40" ry="5" fill="#000" opacity=".1" />
      <rect x="-30" y="26" width="60" height="44" fill="#d0472f" />
      <path d="M-36 26 l36 -26 l36 26z" fill="#b03a26" stroke="#8f2f1f" strokeWidth="2" />
      <rect x="-10" y="40" width="20" height="30" fill="#f4ece0" />
      <path d="M-10 40 l20 30 M10 40 l-20 30" stroke="#d0472f" strokeWidth="2.5" />
      <rect x="-26" y="6" width="8" height="16" fill="#8f2f1f" />
    </g>
    {/* çiftçi */}
    <g transform="translate(165 34)">
      <circle cx="0" cy="0" r="9" fill="#e6b25a" />
      <path d="M-11 -3 q11 -12 22 0z" fill="#c9944f" />
      <rect x="-13" y="-5" width="26" height="4" fill="#b5793f" />
      <path d="M-4 -1 l3 3 M4 -1 l-3 3" stroke="#5a3a1c" strokeWidth="1.5" />
      <path d="M-8 14 q8 -6 16 0 v20 h-16z" fill="#4f7fbf" />
      <rect x="-8" y="34" width="6" height="10" fill="#3a3330" />
      <rect x="2" y="34" width="6" height="10" fill="#3a3330" />
    </g>
  </svg>
);

/* ======================= REGISTRY ======================= */

export const SPRITES = {
  // hayvanlar
  inek: Inek, koyun: Koyun, tavuk: Tavuk, horoz: Horoz, domuz: Domuz,
  ordek: Ordek, tavsan: Tavsan, keci: Keci, hindi: Hindi, at: At,
  kaz: Kaz, arikovani: AriKovani,
  // ağaç & bitki
  agac: Agac, cam: Cam, cali: Cali, bugday: Bugday, mantar: Mantar,
  kaktus: Kaktus, yonca: Yonca, bambu: Bambu, palmiye: Palmiye, elmaagaci: ElmaAgaci,
  // çiçekler
  aycicegi: Aycicegi, papatya: Papatya, gulcicek: Gulcicek, lale: Lale,
  saksi: Saksi, sakura: Sakura, hibiskus: Hibiskus, buket: Buket,
  // yapılar
  cit: Cit, tabela: Tabela, korkuluk: Korkuluk, postakutusu: PostaKutusu,
  traktor: Traktor, cadir: Cadir, fener: Fener, cesme: Cesme,
  ahir: Ahir, kulube: Kulube, ev: Ev, kule: Kule,
  // doğa & süs
  kaya: Kaya, kutuk: Kutuk, nilufer: Nilufer, kampatesi: Kampatesi,
  flamingo: Flamingo, karadam: Karadam, gokkusagi: Gokkusagi, yildiz: Yildiz,
  // ekin olgun
  havuc: Havuc, misir: Misir, cilek: Cilek, domates: Domates, karpuz: Karpuz,
  // büyüme evreleri
  fide: Fide, filiz: Filiz,
};

/* Bir sprite'ı kutu içinde çizer. id yoksa null döner. */
export function Sprite({ id, style, className }) {
  const C = SPRITES[id];
  if (!C) return null;
  return (
    <div className={className} style={{ width: "100%", height: "100%", ...style }}>
      <C />
    </div>
  );
}

/* Ekin evresine göre sprite id'si. */
export function ekinSpriteId(tohumId, evre) {
  if (evre === "fide") return "fide";
  if (evre === "filiz") return "filiz";
  // olgun: gül aslında ağaç
  return tohumId === "gul" ? "agac" : tohumId;
}
