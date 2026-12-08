export const WALL = "#3b3935";

// Textures, gradients and one soft shadow, shared by every plan
export function Defs() {
  return (
    <defs>
      <pattern id="p-grass" width="32" height="32" patternUnits="userSpaceOnUse">
        <rect width="32" height="32" fill="#86a16f" />
        <g fill="#7b9764"><circle cx="5" cy="7" r="3" /><circle cx="21" cy="3" r="2.4" /><circle cx="14" cy="19" r="3.2" /><circle cx="28" cy="24" r="2.6" /><circle cx="4" cy="28" r="2" /></g>
        <g fill="#94ae7c"><circle cx="12" cy="6" r="2" /><circle cx="26" cy="13" r="2.6" /><circle cx="8" cy="17" r="1.8" /><circle cx="19" cy="28" r="2.2" /></g>
      </pattern>
      <pattern id="p-land" width="28" height="28" patternUnits="userSpaceOnUse">
        <rect width="28" height="28" fill="#b8c2a4" />
        <g fill="#aab596"><circle cx="6" cy="6" r="2.4" /><circle cx="20" cy="14" r="2.8" /><circle cx="10" cy="22" r="2" /></g>
      </pattern>
      <pattern id="p-paver" width="24" height="12" patternUnits="userSpaceOnUse">
        <rect width="24" height="12" fill="#cfc8ba" />
        <path d="M0 0H24M0 6H24M12 0V6M0 6V12" stroke="#b6af9f" strokeWidth="1" fill="none" />
      </pattern>
      <pattern id="p-conc" width="22" height="22" patternUnits="userSpaceOnUse">
        <rect width="22" height="22" fill="#c9c9c3" />
        <g fill="#bcbcb6"><circle cx="4" cy="5" r="1.4" /><circle cx="15" cy="9" r="1.8" /><circle cx="9" cy="17" r="1.2" /></g>
        <path d="M0 21.5H22M21.5 0V22" stroke="#b3b3ad" strokeWidth=".8" />
      </pattern>
      <pattern id="p-tile" width="20" height="20" patternUnits="userSpaceOnUse">
        <rect width="20" height="20" fill="#ece8df" />
        <path d="M0 .5H20M.5 0V20" stroke="#d3cdc0" strokeWidth="1" />
      </pattern>
      <pattern id="p-wood" width="60" height="14" patternUnits="userSpaceOnUse">
        <rect width="60" height="14" fill="#c79f6d" />
        <path d="M0 13.5H60M18 0V14M44 0V14" stroke="#a97f4f" strokeWidth=".9" />
        <path d="M4 4H30M34 9H54" stroke="#b78d5c" strokeWidth=".7" />
      </pattern>
      <pattern id="p-carpet" width="10" height="10" patternUnits="userSpaceOnUse">
        <rect width="10" height="10" fill="#d8d3ca" />
        <circle cx="3" cy="3" r=".9" fill="#c9c3b8" /><circle cx="8" cy="7" r=".9" fill="#c9c3b8" />
      </pattern>
      <pattern id="p-rug" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="#a65f4b" />
        <path d="M6 0L12 6L6 12L0 6Z" fill="none" stroke="#c07e68" strokeWidth="1" />
      </pattern>
      <pattern id="p-tarmac" width="24" height="24" patternUnits="userSpaceOnUse">
        <rect width="24" height="24" fill="#45474b" />
        <g fill="#54565c"><circle cx="4" cy="5" r="1.2" /><circle cx="15" cy="11" r="1.5" /><circle cx="9" cy="19" r="1.1" /><circle cx="20" cy="21" r="1.3" /></g>
      </pattern>
      <pattern id="p-roof" width="10" height="10" patternUnits="userSpaceOnUse">
        <rect width="10" height="10" fill="#8794a0" />
        <path d="M2.5 0V10M7.5 0V10" stroke="#74818d" strokeWidth="1.6" />
      </pattern>
      <radialGradient id="p-tree" cx=".38" cy=".35" r=".75">
        <stop offset="0" stopColor="#7cab62" />
        <stop offset="1" stopColor="#3d6a36" />
      </radialGradient>
      <filter id="p-shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="1.5" dy="2.5" stdDeviation="2.2" floodColor="#000" floodOpacity=".38" />
      </filter>
      <filter id="p-blur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
    </defs>
  );
}

/* ---------- Walls, doors, windows ---------- */

function segments(a1, a2, gaps) {
  const out = [];
  let cur = a1;
  [...gaps].sort((p, q) => p[0] - q[0]).forEach(([a, b]) => {
    if (a > cur) out.push([cur, a]);
    cur = Math.max(cur, b);
  });
  if (cur < a2) out.push([cur, a2]);
  return out;
}

export function WallH({ x1, x2, y, t = 4, gaps = [], color = WALL }) {
  return (
    <>
      {segments(x1, x2, gaps).map(([a, b], i) => (
        <rect key={i} x={a} y={y - t / 2} width={b - a} height={t} fill={color} />
      ))}
    </>
  );
}

export function WallV({ y1, y2, x, t = 4, gaps = [], color = WALL }) {
  return (
    <>
      {segments(y1, y2, gaps).map(([a, b], i) => (
        <rect key={i} x={x - t / 2} y={a} width={t} height={b - a} fill={color} />
      ))}
    </>
  );
}

// hinge (hx,hy), closed end (ex,ey) on the wall line, open end (ox,oy). sweep 0 or 1.
export function Door({ hx, hy, ex, ey, ox, oy, sweep = 0 }) {
  const r = Math.hypot(ex - hx, ey - hy);
  return (
    <g fill="none" stroke="#2f2d2a">
      <line x1={hx} y1={hy} x2={ox} y2={oy} strokeWidth="2" />
      <path d={`M${ex} ${ey}A${r} ${r} 0 0 ${sweep} ${ox} ${oy}`} strokeWidth=".8" strokeDasharray="2 2" opacity=".7" />
    </g>
  );
}

export const Win = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#c3e7f6" stroke="#2f2d2a" strokeWidth=".8" />
    {w > h ? <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="#fff" strokeWidth=".8" /> : <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#fff" strokeWidth=".8" />}
  </g>
);

export const RoomLabel = ({ x, y, children, anchor = "start" }) => (
  <text x={x} y={y} fontSize="9" fontWeight="700" fill="#4a463f" opacity=".85" textAnchor={anchor} stroke="#fff" strokeWidth="2.4" paintOrder="stroke" strokeLinejoin="round" style={{ pointerEvents: "none" }}>
    {children}
  </text>
);

/* ---------- Outdoors ---------- */

export const Tree = ({ x, y, r = 20 }) => (
  <g>
    <ellipse cx={x + r * 0.4} cy={y + r * 0.5} rx={r} ry={r * 0.92} fill="#000" opacity=".26" />
    <circle cx={x} cy={y} r={r} fill="url(#p-tree)" />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.52} fill="#8bbb70" opacity=".5" />
    <circle cx={x + r * 0.4} cy={y + r * 0.15} r={r * 0.38} fill="#2c5429" opacity=".35" />
    <circle cx={x - r * 0.1} cy={y + r * 0.45} r={r * 0.3} fill="#2c5429" opacity=".25" />
  </g>
);

export const Shrub = ({ x, y, r = 8 }) => (
  <g>
    <circle cx={x + 1.5} cy={y + 2} r={r} fill="#000" opacity=".2" />
    <circle cx={x} cy={y} r={r} fill="#4f8545" />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.5} fill="#79b068" />
  </g>
);

// Top-down car, nose pointing right. rot rotates around its top-left corner.
export const Car = ({ x, y, w = 72, h = 34, rot = 0, color = "#8f99a3" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} filter="url(#p-shadow)">
    <rect width={w} height={h} rx={h * 0.32} fill={color} />
    <rect x={w * 0.2} y={h * 0.1} width={w * 0.5} height={h * 0.8} rx={4} fill="#2a3138" opacity=".9" />
    <rect x={w * 0.32} y={h * 0.18} width={w * 0.26} height={h * 0.64} rx={3} fill={color} />
    <rect x={w - 5} y={h * 0.1} width={4} height={h * 0.2} rx={1} fill="#fff3b8" />
    <rect x={w - 5} y={h * 0.7} width={4} height={h * 0.2} rx={1} fill="#fff3b8" />
    <rect x={1} y={h * 0.12} width={3} height={h * 0.18} rx={1} fill="#c4392d" />
    <rect x={1} y={h * 0.7} width={3} height={h * 0.18} rx={1} fill="#c4392d" />
  </g>
);

export function Street({ y, w = 480, h = 580, curbY }) {
  const top = curbY ?? y;
  return (
    <g>
      <rect x="0" y={top} width={w} height="20" fill="url(#p-paver)" />
      <rect x="0" y={top + 20} width={w} height={h - top - 20} fill="url(#p-tarmac)" />
      <rect x="0" y={top + 19} width={w} height="2.5" fill="#8d8a82" />
      <line x1="0" x2={w} y1={top + 62} y2={top + 62} stroke="#f1d36b" strokeWidth="3" strokeDasharray="22 16" />
    </g>
  );
}

/* ---------- Furniture (bounding boxes, so they are easy to place) ---------- */

export function Sofa({ x, y, w, h, back = "t", fill = "#66727f", cushions = 3 }) {
  const d = Math.min(w, h) * 0.3;
  const horiz = back === "t" || back === "b";
  const seat = horiz
    ? { x, y: back === "t" ? y + d : y, w, h: h - d }
    : { x: back === "l" ? x + d : x, y, w: w - d, h };
  const bk = {
    t: [x, y, w, d], b: [x, y + h - d, w, d], l: [x, y, d, h], r: [x + w - d, y, d, h],
  }[back];
  const cush = Array.from({ length: cushions }, (_, i) =>
    horiz
      ? [seat.x + 2 + (i * (seat.w - 4)) / cushions, seat.y + 2, (seat.w - 4) / cushions - 1.5, seat.h - 4]
      : [seat.x + 2, seat.y + 2 + (i * (seat.h - 4)) / cushions, seat.w - 4, (seat.h - 4) / cushions - 1.5]
  );
  return (
    <g filter="url(#p-shadow)">
      <rect x={x} y={y} width={w} height={h} rx="5" fill={fill} />
      <rect x={bk[0]} y={bk[1]} width={bk[2]} height={bk[3]} rx="4" fill="#4d5762" />
      {cush.map((c, i) => <rect key={i} x={c[0]} y={c[1]} width={c[2]} height={c[3]} rx="3" fill="#7a8794" />)}
    </g>
  );
}

export function Bed({ x, y, w, h, head = "r", sheet = "#e9e4da", cover = "#5b7a8c" }) {
  const t = 5;
  const horiz = head === "l" || head === "r";
  const hb = { r: [x + w - t, y, t, h], l: [x, y, t, h], t: [x, y, w, t], b: [x, y + h - t, w, t] }[head];
  const pillows = horiz
    ? [[head === "r" ? x + w - t - 10 : x + t + 1, y + 3, 9, h / 2 - 4.5], [head === "r" ? x + w - t - 10 : x + t + 1, y + h / 2 + 1.5, 9, h / 2 - 4.5]]
    : [[x + 3, head === "b" ? y + h - t - 10 : y + t + 1, w / 2 - 4.5, 9], [x + w / 2 + 1.5, head === "b" ? y + h - t - 10 : y + t + 1, w / 2 - 4.5, 9]];
  const sp = horiz ? { x: head === "r" ? x : x + 14, y, w: w - 14, h } : { x, y: head === "b" ? y : y + 14, w, h: h - 14 };
  return (
    <g filter="url(#p-shadow)">
      <rect x={x} y={y} width={w} height={h} rx="2" fill={sheet} stroke="#8b8576" strokeWidth=".8" />
      <rect x={sp.x} y={sp.y} width={sp.w} height={sp.h} rx="2" fill={cover} />
      {pillows.map((p, i) => <rect key={i} x={p[0]} y={p[1]} width={p[2]} height={p[3]} rx="2" fill="#fbf8f1" stroke="#c9c3b5" strokeWidth=".6" />)}
      <rect x={hb[0]} y={hb[1]} width={hb[2]} height={hb[3]} fill="#6a4a30" />
    </g>
  );
}

export const Box = ({ x, y, w, h, fill = "#8a6a49", rx = 1.5, stroke = "#00000040", shadow = true }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth=".7" filter={shadow ? "url(#p-shadow)" : undefined} />
);

export const Round = ({ x, y, r, fill = "#9a7753" }) => (
  <g filter="url(#p-shadow)">
    <circle cx={x} cy={y} r={r} fill={fill} stroke="#00000040" strokeWidth=".7" />
  </g>
);

export const Chair = ({ x, y, s = 9, fill = "#7a5a3c" }) => (
  <rect x={x - s / 2} y={y - s / 2} width={s} height={s} rx="2.5" fill={fill} stroke="#00000040" strokeWidth=".6" />
);

export const Plant = ({ x, y, r = 8 }) => (
  <g>
    <circle cx={x} cy={y} r={r + 2} fill="#b9a58b" />
    <circle cx={x} cy={y} r={r} fill="#4c8a44" />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.5} fill="#7bb56c" />
  </g>
);

export const Toilet = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x="0" y="0" width="14" height="6" rx="1.5" fill="#f4f4f1" stroke="#9a968c" strokeWidth=".7" />
    <ellipse cx="7" cy="12" rx="6" ry="7.5" fill="#fafaf7" stroke="#9a968c" strokeWidth=".7" />
  </g>
);

export const Basin = ({ x, y, w = 16, h = 11 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="2" fill="#f4f4f1" stroke="#9a968c" strokeWidth=".7" />
    <ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2 - 3} ry={h / 2 - 2.5} fill="#dfe8ee" />
  </g>
);

export const Desk = ({ x, y, w = 36, h = 20, chair = "b", monitor = true }) => {
  const cx = x + w / 2;
  const chairPos = chair === "b" ? [cx, y + h + 7] : [cx, y - 7];
  return (
    <g>
      <Box x={x} y={y} w={w} h={h} fill="#b88f62" />
      {monitor && <rect x={cx - 6} y={chair === "b" ? y + 3 : y + h - 6} width="12" height="3.5" rx="1" fill="#1d1f22" />}
      <rect x={cx - 4} y={chair === "b" ? y + h - 8 : y + 3} width="8" height="4" rx="1" fill="#e6e6e2" />
      <Chair x={chairPos[0]} y={chairPos[1]} s={11} fill="#3b4048" />
    </g>
  );
};

export const Shelf = ({ x, y, w, h, vertical = false }) => {
  const n = Math.floor((vertical ? h : w) / 7);
  const cols = ["#d9534f", "#f0ad4e", "#5bc0de", "#5cb85c", "#8e6bbf", "#e8e8e8", "#e0852e"];
  return (
    <g filter="url(#p-shadow)">
      <rect x={x} y={y} width={w} height={h} fill="#7a7f86" stroke="#00000050" strokeWidth=".7" />
      {Array.from({ length: n }, (_, i) =>
        vertical ? (
          <rect key={i} x={x + 1.5} y={y + 1.5 + i * 7} width={w - 3} height="5" fill={cols[(i * 3) % cols.length]} opacity=".9" />
        ) : (
          <rect key={i} x={x + 1.5 + i * 7} y={y + 1.5} width="5" height={h - 3} fill={cols[(i * 3) % cols.length]} opacity=".9" />
        )
      )}
    </g>
  );
};

