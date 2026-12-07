import type { ReactNode } from "react";

/**
 * Flat 2D illustrations that sit behind each step of the day timeline: a
 * full-width strip of ground or sea, and one drawing at the outer edge of the
 * screen, on the same side as the step's text. Purely decorative.
 */

const FROND = "M0 0C26-38 84-48 132 6C92-14 42-12 0 0Z";

function Palm({ x, y, height, lean = 0, scale = 1, trunk, leaf, leafDark }: {
  x: number; y: number; height: number; lean?: number; scale?: number;
  trunk: string; leaf: string; leafDark: string;
}) {
  const tx = x + lean;
  const ty = y - height;
  const mid = y - height * 0.5;
  return (
    <g>
      <path
        d={`M${x - 11} ${y}Q${x - 6 + lean * 0.15} ${mid} ${tx - 5} ${ty}H${tx + 5}Q${x + 10 + lean * 0.15} ${mid} ${x + 11} ${y}Z`}
        fill={trunk}
      />
      <g transform={`translate(${tx} ${ty}) scale(${scale})`}>
        <g className="scene-sway">
          {[[-62, 1], [58, -1], [8, 1], [-8, -1]].map(([r, s]) => (
            <path key={`d${r}`} d={FROND} fill={leafDark} transform={`scale(${s} 1) rotate(${r * s})`} />
          ))}
          {[[-28, 1], [28, -1], [42, 1], [-42, -1]].map(([r, s]) => (
            <path key={`l${r}`} d={FROND} fill={leaf} transform={`scale(${s} 1) rotate(${r * s})`} />
          ))}
        </g>
        <circle cx="-7" cy="8" r="8" fill="#d98a3d" />
        <circle cx="8" cy="10" r="8" fill="#c4742e" />
      </g>
    </g>
  );
}

type Scene = { ground: [string, string]; wave: boolean; art: ReactNode };

const SCENES: Scene[] = [
  // 2 pm: the hotel front, a palm, a suitcase and a king coconut (right side)
  {
    ground: ["#cfdcb4", "#b4ca9c"],
    wave: false,
    art: (
      <>
        <path d="M196 300H420V500H196Z" fill="#f6e3bd" />
        <path d="M170 306L222 232H420V306Z" fill="#d9774f" />
        <path d="M170 306H420V318H170Z" fill="#b95c3b" />
        <path d="M254 500V400a30 30 0 0 1 60 0V500Z" fill="#8a5a3c" />
        <path d="M284 370V500" stroke="#6f452c" strokeWidth="3" />
        <path d="M334 372a26 26 0 0 1 52 0V440H334Z" fill="#9fcfd0" />
        <path d="M360 346V440M334 396H386" stroke="#fff8e8" strokeWidth="4" />
        <path d="M326 440H394V450H326Z" fill="#d9774f" />
        <Palm x={146} y={502} height={360} lean={-18} scale={0.88} trunk="#b58a5e" leaf="#7fae72" leafDark="#5f9163" />
        <path d="M192 440v-14h26v14" fill="none" stroke="#7c3b50" strokeWidth="6" />
        <rect x="172" y="440" width="66" height="62" rx="8" fill="#c65f7c" />
        <path d="M188 440V502M222 440V502" stroke="#7c3b50" strokeWidth="5" />
        <path d="M66 468l16-40" stroke="#c2006b" strokeWidth="5" strokeLinecap="round" />
        <path d="M30 474a28 30 0 0 0 56 0Q58 462 30 474Z" fill="#e8983e" />
        <ellipse cx="58" cy="472" rx="28" ry="8" fill="#fff3d6" />
      </>
    ),
  },
  // 4 pm: umbrella, lounger, beach ball and a sailing boat (left side)
  {
    ground: ["#8cc8cb", "#f0d49c"],
    wave: true,
    art: (
      <>
        <g className="scene-bob">
          <path d="M318 388H404L390 412H332Z" fill="#c65f7c" />
          <path d="M358 296V388" stroke="#7a5a43" strokeWidth="4" />
          <path d="M364 300Q402 350 400 380H364Z" fill="#fff8e8" />
          <path d="M352 314Q326 350 324 380H352Z" fill="#f3b562" />
        </g>
        <path d="M128 196L164 500" stroke="#8a6346" strokeWidth="8" strokeLinecap="round" />
        <path d="M-12 262C-16 130 190 80 262 226Q232 206 200 226Q168 208 136 232Q100 218 68 246Q26 232 -12 262Z" fill="#e2687a" />
        <path d="M128 150C80 160 64 206 68 246Q100 218 136 232Q168 208 200 226C196 180 170 152 128 150Z" fill="#fff3dc" />
        <circle cx="127" cy="146" r="8" fill="#8a6346" />
        <path d="M18 440L64 456H204L250 388" fill="none" stroke="#fff8e8" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M70 464L54 502M196 464L212 502" stroke="#8a6346" strokeWidth="8" strokeLinecap="round" />
        <circle cx="276" cy="478" r="25" fill="#fff8e8" />
        <path d="M276 453a25 25 0 0 1 22 13L276 478ZM300 486a25 25 0 0 1-20 17L276 478ZM256 493a25 25 0 0 1-4-25L276 478Z" fill="#3f9aa3" />
      </>
    ),
  },
  // 6 pm: leaning palms, a hammock and birds going home (right side)
  {
    ground: ["#e58a6c", "#b9607a"],
    wave: true,
    art: (
      <>
        <path d="M30 150q14-16 26 0q12-16 26 0M96 106q11-12 20 0q10-12 20 0M122 176q9-10 17 0q8-10 17 0" fill="none" stroke="#6d3552" strokeWidth="4" strokeLinecap="round" />
        <Palm x={118} y={504} height={240} lean={-28} scale={0.64} trunk="#6d3552" leaf="#8a4460" leafDark="#6d3552" />
        <Palm x={356} y={504} height={370} lean={-22} scale={1.1} trunk="#5b2c49" leaf="#7a3a5a" leafDark="#5b2c49" />
        <path d="M104 384Q226 520 346 372Q232 462 104 384Z" fill="#ffd9a0" />
        <path d="M104 384Q226 520 346 372" fill="none" stroke="#c2006b" strokeWidth="5" />
        <path d="M150 424l10 14M190 446l6 16M232 452l2 18M274 440l-6 18M310 410l-10 18" stroke="#c2006b" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  // 7:30 pm: a candlelit table for two under string lights (left side)
  {
    ground: ["#a94d68", "#7e3a5c"],
    wave: false,
    art: (
      <>
        <path d="M0 116Q110 206 220 136T420 124" fill="none" stroke="#5a2746" strokeWidth="4" />
        {[[40, 143], [96, 163], [154, 160], [212, 140], [270, 115], [330, 106], [388, 116]].map(([cx, cy], i) => (
          <g key={cx} className="scene-glow" style={{ animationDelay: `${i * -0.7}s` }}>
            <circle cx={cx} cy={cy + 14} r="22" fill="#ffd98a" opacity="0.28" />
            <circle cx={cx} cy={cy + 14} r="9" fill="#ffe3a3" />
          </g>
        ))}
        <path d="M34 318V502M34 420H102V502" fill="none" stroke="#4d2240" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M362 318V502M362 420H294V502" fill="none" stroke="#4d2240" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M96 382H300L284 470Q266 458 248 472Q230 458 212 472Q194 458 176 472Q158 458 140 472Q126 460 112 470Z" fill="#fbe9d2" />
        <path d="M86 372H310V386H86Z" fill="#fff6e6" />
        <path d="M198 470V502" stroke="#4d2240" strokeWidth="12" />
        <circle cx="198" cy="306" r="44" fill="#ffd98a" fillOpacity="0.3" className="scene-glow" />
        <path d="M190 326H206V372H190Z" fill="#fff6e6" />
        <path d="M198 286q15 20 0 36q-15-16 0-36Z" fill="#ffb347" className="scene-glow" />
        {[138, 258].map((x) => (
          <g key={x}>
            <path d={`M${x - 14} 318H${x + 14}Q${x + 14} 348 ${x} 348Q${x - 14} 348 ${x - 14} 318Z`} fill="#ffe9ef" />
            <path d={`M${x - 13} 328H${x + 13}Q${x + 10} 347 ${x} 347Q${x - 10} 347 ${x - 13} 328Z`} fill="#c2006b" />
            <path d={`M${x} 348V370M${x - 10} 370H${x + 10}`} stroke="#ffe9ef" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}
      </>
    ),
  },
  // 10 pm: a stilt cabana with the lamp still on, over a dark sea (right side)
  {
    ground: ["#5b5488", "#3d3a68"],
    wave: true,
    art: (
      <>
        <Palm x={112} y={504} height={250} lean={-16} scale={0.68} trunk="#37305c" leaf="#4b5580" leafDark="#39416b" />
        <path d="M184 428V510M262 428V510M340 428V510M406 428V510" stroke="#2f2950" strokeWidth="10" />
        <path d="M184 306H420V420H184Z" fill="#71608f" />
        <path d="M140 316Q226 270 264 182H420V316Z" fill="#453b6b" />
        <path d="M140 316Q226 270 264 182M190 316Q262 270 300 182M248 316Q306 270 338 182M312 316Q352 270 378 182" fill="none" stroke="#5b5086" strokeWidth="4" />
        <circle cx="258" cy="366" r="70" fill="#ffd98a" fillOpacity="0.22" className="scene-glow" />
        <path d="M222 336H294V396H222Z" fill="#ffd98a" />
        <path d="M258 336V396M222 366H294" stroke="#453b6b" strokeWidth="5" />
        <path d="M330 336H386V420H330Z" fill="#453b6b" />
        <circle cx="340" cy="380" r="4" fill="#ffd98a" />
        <path d="M150 418H420V432H150Z" fill="#37305c" />
        <path d="M158 418V384M158 388H184" stroke="#37305c" strokeWidth="6" />
        <g fill="none" stroke="#e7def5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M196 150h24l-24 28h24" />
          <path d="M236 98h32l-32 38h32" opacity="0.75" />
        </g>
      </>
    ),
  },
];

export function TimelineScene({ index, flip }: { index: number; flip: boolean }) {
  const scene = SCENES[index % SCENES.length];
  const [back, front] = scene.ground;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -bottom-16 -top-16 left-1/2 w-screen -translate-x-1/2"
    >
      {/* Ground or sea, fading out before the next step */}
      <svg
        viewBox="0 0 1600 240"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[200px] w-full opacity-80 md:h-[250px]"
      >
        <defs>
          {[back, front].map((color, i) => (
            <linearGradient key={i} id={`scene-${index}-${i}`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={i ? 95 : 30} y2="240">
              <stop offset="0" stopColor={color} />
              <stop offset="0.35" stopColor={color} stopOpacity="0.7" />
              <stop offset="0.65" stopColor={color} stopOpacity="0.28" />
              <stop offset="0.85" stopColor={color} stopOpacity="0.06" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {scene.wave ? (
          <>
            <path d="M0 62Q100 34 200 62T400 62T600 62T800 62T1000 62T1200 62T1400 62T1600 62V240H0Z" fill={`url(#scene-${index}-0)`} />
            <path d="M0 126Q200 92 400 122T800 122T1200 122T1600 122V240H0Z" fill={`url(#scene-${index}-1)`} />
          </>
        ) : (
          <>
            <path d="M0 84Q320 10 700 72T1600 48V240H0Z" fill={`url(#scene-${index}-0)`} />
            <path d="M0 130Q420 84 860 128T1600 108V240H0Z" fill={`url(#scene-${index}-1)`} />
          </>
        )}
      </svg>

      {/* The drawing, at the outer edge on the text side */}
      <svg
        viewBox="0 0 420 520"
        className={`absolute max-md:right-0 max-md:-top-7 max-md:w-[110px] max-md:opacity-85 md:bottom-[84px] md:w-[clamp(190px,23vw,430px)] md:opacity-50 lg:opacity-90 ${flip ? "md:left-0" : "md:right-0"}`}
      >
        {scene.art}
      </svg>
    </div>
  );
}
