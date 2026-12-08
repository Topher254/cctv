import { Car, Defs, Shrub, Street, Tree } from "./parts.jsx";
import { outCam, rectD } from "./geo.js";

// Square compound, 400 x 400. Gate in the bottom wall, house in the middle.
const X0 = 40, X1 = 440, Y0 = 60, Y1 = 460;
const HOUSE = { x: 150, y: 130, w: 180, h: 140 };
const INSIDE = `${rectD(X0 + 4, Y0 + 4, X1 - X0 - 8, Y1 - Y0 - 8)} ${rectD(HOUSE.x, HOUSE.y, HOUSE.w, HOUSE.h)}`;
const OUTSIDE = rectD(100, Y1 + 4, 280, 120);

const spots = () => [
  outCam("tl", "Top-left corner: top wall", "bullet", 52, 72, { dir: 6, fov: 46, range: 400, clipD: INSIDE }),
  outCam("br", "Bottom-right corner: right wall", "bullet", 428, 450, { dir: -96, fov: 46, range: 400, clipD: INSIDE }),
  outCam("bl-left", "Bottom-left corner: left wall", "bullet", 50, 444, { dir: -84, fov: 46, range: 400, clipD: INSIDE }),
  outCam("bl-bottom", "Bottom-left corner: gate wall", "bullet", 60, 452, { dir: -6, fov: 46, range: 400, clipD: INSIDE }),
  outCam("gate-dome", "Dome outside the gate", "vandal", 240, 473, { dir: 90, fov: 130, range: 95, clipD: OUTSIDE }),
];

function Scene() {
  return (
    <g style={{ pointerEvents: "none" }}>
      <rect width="480" height="580" fill="url(#p-land)" />
      <Street y={470} curbY={470} />

      {/* lawn */}
      <rect x={X0 + 4} y={Y0 + 4} width={X1 - X0 - 8} height={Y1 - Y0 - 8} fill="url(#p-grass)" />

      {/* driveway and parking pad */}
      <rect x="210" y="270" width="60" height="190" fill="url(#p-paver)" />
      <rect x="270" y="338" width="130" height="86" fill="url(#p-paver)" />
      <rect x="210" y="270" width="60" height="190" fill="none" stroke="#a79f8e" strokeWidth="1.5" />
      <rect x="270" y="338" width="130" height="86" fill="none" stroke="#a79f8e" strokeWidth="1.5" />
      <g stroke="#f4f1e8" strokeWidth="1.6" opacity=".85"><line x1="335" y1="338" x2="335" y2="424" /></g>
      <Car x={290} y={354} color="#b1403a" />

      {/* footpath to the house door */}
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={110} y={282 + i * 18} width="20" height="12" rx="2" fill="#d6cfc0" stroke="#b3ab9a" strokeWidth=".8" />)}

      {/* house (roof seen from above) */}
      <rect x={HOUSE.x + 7} y={HOUSE.y + 9} width={HOUSE.w} height={HOUSE.h} fill="#000" opacity=".32" filter="url(#p-blur)" />
      <rect x={HOUSE.x} y={HOUSE.y} width={HOUSE.w} height={HOUSE.h} fill="url(#p-roof)" stroke="#555d65" strokeWidth="2" />
      <rect x={HOUSE.x} y={HOUSE.y} width={HOUSE.w} height={HOUSE.h / 2} fill="#fff" opacity=".13" />
      <rect x={HOUSE.x} y={HOUSE.y + HOUSE.h / 2} width={HOUSE.w} height={HOUSE.h / 2} fill="#000" opacity=".1" />
      <line x1={HOUSE.x} y1={HOUSE.y + HOUSE.h / 2} x2={HOUSE.x + HOUSE.w} y2={HOUSE.y + HOUSE.h / 2} stroke="#4c545c" strokeWidth="3" />
      <rect x={HOUSE.x + 130} y={HOUSE.y + 18} width="14" height="14" fill="#6b727a" stroke="#4c545c" strokeWidth="1" />

      {/* water tank, trees, shrubs */}
      <circle cx="104" cy="180" r="12" fill="#6e7a85" stroke="#4c545c" strokeWidth="1.5" />
      <circle cx="104" cy="180" r="7" fill="#8795a1" />
      <Tree x={82} y={112} r={26} />
      <Tree x={398} y={106} r={28} />
      <Tree x={84} y={392} r={22} />
      <Tree x={412} y={272} r={19} />
      {[70, 100, 130].map((x) => <Shrub key={x} x={x} y={440} r={8} />)}
      {[360, 388, 416].map((x) => <Shrub key={x} x={x} y={440} r={8} />)}
      {[170, 200, 300, 330].map((x) => <Shrub key={x} x={x} y={288} r={7} />)}

      {/* perimeter wall */}
      <g fill="#5a564f">
        <rect x={X0 - 4} y={Y0 - 4} width={X1 - X0 + 8} height="8" />
        <rect x={X0 - 4} y={Y0 - 4} width="8" height={Y1 - Y0 + 8} />
        <rect x={X1 - 4} y={Y0 - 4} width="8" height={Y1 - Y0 + 8} />
        <rect x={X0 - 4} y={Y1 - 4} width="164" height="8" />
        <rect x="280" y={Y1 - 4} width={X1 - 280 + 4} height="8" />
      </g>
      <g fill="#6d6962" stroke="#3f3c37" strokeWidth="1">
        {[[X0, Y0], [X1, Y0], [X0, Y1], [X1, Y1], [200, Y1], [280, Y1]].map(([x, y], i) => <rect key={i} x={x - 8} y={y - 8} width="16" height="16" />)}
      </g>
      {/* gate */}
      <g>
        <rect x="208" y={Y1 - 3} width="64" height="6" fill="#2b2b2b" />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={211 + i * 7.4} x2={211 + i * 7.4} y1={Y1 - 3} y2={Y1 + 3} stroke="#8c8c8c" strokeWidth="1" />)}
        <line x1="240" y1={Y1 - 4} x2="240" y2={Y1 + 4} stroke="#ffb000" strokeWidth="1.5" />
      </g>
    </g>
  );
}

export default {
  id: "compound",
  label: "Compound",
  tagline: "Perimeter wall, gate and every side",
  size: [480, 580],
  spots,
  Scene,
};
