import { Car, Shrub, Street, Tree } from "./parts.jsx";
import { aim, outCam, rectD } from "./geo.js";

// The compound is always a square or rectangle: wall all round, gate in the bottom wall.
// Home and Shop plans share it, so the outside protection is the same everywhere.
export const X0 = 40, X1 = 440, Y0 = 60, Y1 = 460;

// The building in the middle of the compound
export const BUILDING = { x: 110, y: 110, w: 260, h: 160 };

// The same five outside cameras as the Compound plan
export function outsideSpots(b = BUILDING) {
  const inside = `${rectD(X0 + 4, Y0 + 4, X1 - X0 - 8, Y1 - Y0 - 8)} ${rectD(b.x, b.y, b.w, b.h)}`;
  const outside = rectD(100, Y1 + 4, 280, 120);
  return [
    outCam("tl", "Top-left corner: top wall", "bullet", 52, 72, { dir: 6, fov: 46, range: 400, clipD: inside }),
    outCam("br", "Bottom-right corner: right wall", "bullet", 428, 450, { dir: -96, fov: 46, range: 400, clipD: inside }),
    outCam("bl-left", "Bottom-left corner: left wall", "bullet", 50, 444, { dir: -84, fov: 46, range: 400, clipD: inside }),
    outCam("bl-bottom", "Bottom-left corner: gate wall", "bullet", 60, 452, { dir: -6, fov: 46, range: 400, clipD: inside }),
    outCam("gate-dome", "Dome outside the gate", "vandal", 240, 473, { dir: 90, fov: 130, range: 95, clipD: outside }),
  ];
}

// Land, street, lawn, driveway, parking and trees. Draw the building after this.
export function CompoundGround() {
  return (
    <g>
      <rect width="480" height="580" fill="url(#p-land)" />
      <Street y={470} curbY={470} />
      <rect x={X0 + 4} y={Y0 + 4} width={X1 - X0 - 8} height={Y1 - Y0 - 8} fill="url(#p-grass)" />

      <rect x="210" y="270" width="60" height="190" fill="url(#p-paver)" />
      <rect x="270" y="338" width="130" height="86" fill="url(#p-paver)" />
      <rect x="210" y="270" width="60" height="190" fill="none" stroke="#a79f8e" strokeWidth="1.5" />
      <rect x="270" y="338" width="130" height="86" fill="none" stroke="#a79f8e" strokeWidth="1.5" />
      <line x1="335" y1="338" x2="335" y2="424" stroke="#f4f1e8" strokeWidth="1.6" opacity=".85" />
      <Car x={290} y={354} color="#b1403a" />

      <Tree x={82} y={112} r={26} />
      <Tree x={398} y={106} r={28} />
      <Tree x={84} y={392} r={22} />
      <Tree x={412} y={272} r={19} />
      {[70, 100, 130].map((x) => <Shrub key={x} x={x} y={440} r={8} />)}
      {[360, 388, 416].map((x) => <Shrub key={x} x={x} y={440} r={8} />)}
    </g>
  );
}

// Perimeter wall, corner posts and the gate
export function CompoundWall() {
  return (
    <g>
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
      <g>
        <rect x="208" y={Y1 - 3} width="64" height="6" fill="#2b2b2b" />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={211 + i * 7.4} x2={211 + i * 7.4} y1={Y1 - 3} y2={Y1 + 3} stroke="#8c8c8c" strokeWidth="1" />)}
        <line x1="240" y1={Y1 - 4} x2="240" y2={Y1 + 4} stroke="#ffb000" strokeWidth="1.5" />
      </g>
    </g>
  );
}

// A blank room. No pin is drawn: tapping anywhere in the room puts a camera in it and the whole room lights up.
export function roomArea(id, name, [x, y, w, h]) {
  const px = x + 10;
  const py = y + Math.min(10, h / 2);
  return {
    id,
    name,
    group: "Inside",
    location: "inside",
    camera: "dome",
    room: true,
    x: px,
    y: py,
    dir: aim(px, py, x + w / 2, y + h / 2),
    fov: 110,
    range: Math.hypot(w, h),
    clipD: rectD(x, y, w, h),
    hit: { x, y, w, h },
  };
}