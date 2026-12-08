import { useEffect, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");
const stamp = (d) =>
  `${pad(d.getDate())} ${d.toLocaleString("en-GB", { month: "short" })} ${d.getFullYear()}  ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

const Walker = ({ delay = 0 }) => (
  <g className="walker" style={{ animationDelay: `${delay}s` }} stroke="#d8d8d8" strokeWidth="2" strokeLinecap="round" fill="none">
    <circle cx="0" cy="58" r="3.6" fill="#d8d8d8" stroke="none" />
    <path d="M0 62 V76 M0 66 L-5 73 M0 66 L5 72 M0 76 L-4 88 M0 76 L4 88" />
  </g>
);

const SCENES = {
  gate: (
    <>
      <rect width="160" height="100" fill="#1c1c1c" />
      <rect y="84" width="160" height="16" fill="#2b2b2b" />
      <rect x="0" y="30" width="38" height="56" fill="#3a3a3a" />
      <rect x="122" y="30" width="38" height="56" fill="#3a3a3a" />
      <rect x="40" y="36" width="80" height="3" fill="#888" />
      <g stroke="#888" strokeWidth="1.6">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={i} x1={46 + i * 6.8} y1="38" x2={46 + i * 6.8} y2="86" />
        ))}
      </g>
      <Walker />
    </>
  ),
  compound: (
    <>
      <rect width="160" height="100" fill="#1d1d1d" />
      <rect y="70" width="160" height="30" fill="#2c2c2c" />
      <rect x="112" y="34" width="5" height="40" fill="#444" />
      <circle cx="114" cy="30" r="16" fill="#3b3b3b" />
      <rect x="22" y="58" width="74" height="20" rx="5" fill="#8a8a8a" />
      <rect x="36" y="46" width="44" height="16" rx="5" fill="#a3a3a3" />
      <circle cx="40" cy="80" r="6" fill="#111" />
      <circle cx="80" cy="80" r="6" fill="#111" />
    </>
  ),
  backyard: (
    <>
      <rect width="160" height="100" fill="#1c1c1c" />
      <rect y="72" width="160" height="28" fill="#2a2a2a" />
      <g fill="#444">
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={i * 12 + 2} y="22" width="9" height="56" />
        ))}
      </g>
      <rect x="104" y="42" width="38" height="36" fill="#666" />
      <rect x="112" y="52" width="10" height="26" fill="#2a2a2a" />
      <line x1="10" y1="48" x2="90" y2="54" stroke="#999" strokeWidth="1" />
    </>
  ),
  living: (
    <>
      <rect width="160" height="100" fill="#202020" />
      <rect y="76" width="160" height="24" fill="#2d2d2d" />
      <rect x="92" y="18" width="52" height="38" fill="#6a6a6a" />
      <line x1="118" y1="18" x2="118" y2="56" stroke="#202020" strokeWidth="2" />
      <rect x="18" y="52" width="66" height="26" rx="4" fill="#8f8f8f" />
      <rect x="18" y="42" width="66" height="14" rx="4" fill="#a9a9a9" />
      <rect x="100" y="66" width="40" height="10" fill="#555" />
    </>
  ),
};

const FEEDS = [
  { id: "gate", cam: "CAM 1", name: "Main gate" },
  { id: "compound", cam: "CAM 2", name: "Compound" },
  { id: "backyard", cam: "CAM 3", name: "Backyard" },
  { id: "living", cam: "CAM 4", name: "Living room" },
];

export default function CctvMonitor() {
  const now = useClock();
  return (
    <figure className="monitor" aria-label="Sample view of a four camera CCTV system">
      <div className="monitor-grid">
        {FEEDS.map((f, i) => (
          <div className="tile" key={f.id} style={{ "--i": i }}>
            <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              {SCENES[f.id]}
            </svg>
            <div className="osd osd-tl">{f.cam} {f.name}</div>
            <div className="osd osd-tr"><i className="rec" /> REC</div>
            <div className="osd osd-bl">{stamp(now)}</div>
          </div>
        ))}
      </div>
      <figcaption>Sample view of a four-camera system</figcaption>
    </figure>
  );
}
