import {
  Basin, Bed, Box, Chair, Door, Car, Plant, Round, RoomLabel, Shrub, Sofa, Street, Toilet, Tree, WallH, WallV, Win,
} from "./parts.jsx";
import { outCam, rectD, roomDome } from "./geo.js";

const F = 400; // front wall of the house
const HX0 = 64, HX1 = 424;
const PX0 = 30, PX1 = 450, PY0 = 40, PY1 = 500;

export const clampBedrooms = (n) => Math.max(1, Math.min(4, Math.round(Number(n) || 2)));

// Everything about the house that depends on the number of bedrooms
export function geo(bedrooms) {
  const B = clampBedrooms(bedrooms);
  const H = Math.max(210, 70 * B + 50);
  const T = F - H;
  const hc = (H - 50) / B;
  const beds = Array.from({ length: B }, (_, i) => ({
    i,
    id: i === 0 ? "master" : `bed${i}`,
    name: i === 0 ? "Master bedroom" : `Bedroom ${i}`,
    x: 276, y: T + i * hc, w: 148, h: hc,
  }));
  return {
    B, H, T, hc, beds,
    living: { x: HX0, y: F - 130, w: 186, h: 130 },
    kitchen: { x: HX0, y: T, w: 186, h: H - 130 },
    bath: { x: 276, y: F - 50, w: 148, h: 50 },
  };
}

const r4 = (r) => [r.x, r.y, r.w, r.h];

function spots(params = {}) {
  const g = geo(params.bedrooms);
  const inside = `${rectD(PX0 + 4, PY0 + 4, PX1 - PX0 - 8, PY1 - PY0 - 8)} ${rectD(HX0, g.T, HX1 - HX0, g.H)}`;
  const front = rectD(PX0 + 4, F, PX1 - PX0 - 8, PY1 - F - 4);
  const back = rectD(PX0 + 4, PY0 + 4, PX1 - PX0 - 8, g.T - PY0 - 4);
  return [
    outCam("gate-dome", "Dome outside the gate", "vandal", 240, 514, { dir: 90, fov: 130, range: 95, clipD: rectD(100, PY1 + 4, 280, 120) }),
    outCam("gate", "Main gate and driveway", "bullet", 240, 490, { dir: -90, fov: 70, range: 175, clipD: inside }),
    outCam("front-door", "Front door and porch", "bullet", 112, F + 4, { dir: 90, fov: 92, range: 100, clipD: front }),
    outCam("parking", "Parking", "bullet", 380, F + 4, { dir: 100, fov: 100, range: 130, clipD: front }),
    outCam("backyard", "Backyard", "bullet", 250, g.T - 4, { dir: -90, fov: 110, range: 160, clipD: back }),
    outCam("side-left", "Left side of the house", "bullet", 68, F + 4, { dir: -90, fov: 26, range: 370, clipD: inside }),
    outCam("side-right", "Right side of the house", "bullet", 420, F + 4, { dir: -90, fov: 26, range: 370, clipD: inside }),
    roomDome("living", "Living room", r4(g.living), "tr"),
    roomDome("kitchen", "Kitchen and dining", r4(g.kitchen), "tr"),
    ...g.beds.map((b) => roomDome(b.id, b.name, r4(b), "tl")),
  ];
}

function Kitchen({ x, y, w, h }) {
  const tcx = x + w * 0.62, tcy = y + h - 32;
  return (
    <g>
      <Box x={x + 24} y={y + 3} w={w - 28} h={18} fill="#cfcac0" />
      <Box x={x + 3} y={y + 3} w={20} h={22} fill="#e9ebed" />
      <line x1={x + 21} y1={y + 8} x2={x + 21} y2={y + 20} stroke="#8d949a" strokeWidth="1.4" />
      <Box x={x + 3} y={y + 27} w={16} h={Math.min(h - 36, 44)} fill="#cfcac0" />
      <rect x={x + 62} y={y + 6} width="30" height="12" rx="2" fill="#aeb8be" stroke="#80898f" strokeWidth=".8" />
      <circle cx={x + 77} cy={y + 12} r="1.6" fill="#6f777c" />
      <rect x={x + 116} y={y + 5} width="32" height="14" rx="1.5" fill="#25262a" />
      {[[121, 9], [121, 15], [131, 9], [131, 15]].map(([dx, dy], i) => <circle key={i} cx={x + dx + 6} cy={y + dy + 1} r="3" fill="none" stroke="#9a9ca2" strokeWidth=".8" />)}
      <Box x={tcx - 28} y={tcy - 15} w={56} h={30} fill="#a47b52" rx={3} />
      {[[-14, -22], [14, -22], [-14, 22], [14, 22]].map(([dx, dy], i) => <Chair key={i} x={tcx + dx} y={tcy + dy} s={9} />)}
    </g>
  );
}

function Bedroom({ b }) {
  const master = b.i === 0;
  const cy = b.y + b.h / 2;
  const bedW = master ? 62 : 56, bedH = master ? 46 : 30;
  const by = cy - bedH / 2;
  return (
    <g>
      <Box x={b.x + 4} y={b.y + 3} w={46} h={13} fill="#8c6d4e" />
      <line x1={b.x + 27} y1={b.y + 4} x2={b.x + 27} y2={b.y + 15} stroke="#00000055" strokeWidth=".8" />
      <Bed x={b.x + b.w - bedW - 4} y={by} w={bedW} h={bedH} head="r" cover={master ? "#7a6a8c" : "#5b8a7a"} />
      {master && (
        <>
          <Box x={b.x + b.w - 14} y={by - 9} w={10} h={8} fill="#9b7a55" />
          <Box x={b.x + b.w - 14} y={by + bedH + 1} w={10} h={8} fill="#9b7a55" />
        </>
      )}
      {b.h > 120 && <Box x={b.x + 6} y={b.y + b.h - 22} w={40} h={16} fill="#a07d58" />}
    </g>
  );
}

function Scene({ params = {} }) {
  const g = geo(params.bedrooms);
  const { T, H, hc } = g;
  const treeY = (PY0 + T) / 2;
  const treeR = Math.min(26, (T - PY0) / 2 + 6);
  return (
    <g style={{ pointerEvents: "none" }}>
      <rect width="480" height="580" fill="url(#p-land)" />
      <Street curbY={508} />
      <rect x={PX0 + 4} y={PY0 + 4} width={PX1 - PX0 - 8} height={PY1 - PY0 - 8} fill="url(#p-grass)" />

      {/* driveway, parking apron, front path */}
      <rect x="205" y={F} width="70" height={PY1 - F} fill="url(#p-paver)" stroke="#a79f8e" strokeWidth="1.5" />
      <rect x="296" y="412" width="150" height="84" fill="url(#p-paver)" stroke="#a79f8e" strokeWidth="1.5" />
      <line x1="372" y1="412" x2="372" y2="496" stroke="#f4f1e8" strokeWidth="1.6" opacity=".85" />
      <Car x={330} y={486} rot={-90} color="#3f5f8f" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={101} y={F + 10 + i * 17} width="22" height="11" rx="2" fill="#d6cfc0" stroke="#b3ab9a" strokeWidth=".8" />)}
      {[0, 1, 2].map((i) => <rect key={i} x={126 + i * 26} y={F + 78 - i * 2} width="22" height="11" rx="2" fill="#d6cfc0" stroke="#b3ab9a" strokeWidth=".8" />)}

      <Tree x={112} y={treeY} r={treeR} />
      <Tree x={392} y={treeY} r={treeR + 2} />
      <Tree x={62} y={472} r={20} />
      {[84, 138, 168].map((x) => <Shrub key={x} x={x} y={F + 100} r={8} />)}
      {[330, 400].map((x) => <Shrub key={x} x={x} y={F + 8} r={7} />)}
      <circle cx="46" cy={T + 20} r="9" fill="#6e7a85" stroke="#4c545c" strokeWidth="1.5" />

      {/* house */}
      <rect x={HX0 + 6} y={T + 8} width={HX1 - HX0} height={H} fill="#000" opacity=".3" filter="url(#p-blur)" />
      <rect x={HX0} y={T} width={HX1 - HX0} height={H} fill="#d9d3c8" />
      <rect {...g.living} fill="url(#p-wood)" />
      <rect {...g.kitchen} fill="url(#p-tile)" />
      <rect x="250" y={T} width="26" height={H} fill="url(#p-tile)" />
      <rect {...g.bath} fill="url(#p-tile)" />
      {g.beds.map((b) => <rect key={b.id} x={b.x} y={b.y} width={b.w} height={b.h} fill="url(#p-carpet)" />)}

      {/* furniture */}
      <rect x="92" y={F - 108} width="120" height="76" rx="3" fill="url(#p-rug)" stroke="#7d4636" strokeWidth="1.2" />
      <Box x={68} y={F - 94} w={12} h={44} fill="#26272b" />
      <Box x={118} y={F - 78} w={34} h={28} fill="#8a6a49" rx={3} />
      <Sofa x={168} y={F - 104} w={30} h={64} back="r" />
      <Sofa x={108} y={F - 124} w={34} h={24} back="t" cushions={1} fill="#8a5d4e" />
      <Round x={218} y={F - 114} r={7} fill="#a07d58" />
      <Plant x={236} y={F - 12} r={8} />
      <Plant x={77} y={F - 20} r={7} />
      <Kitchen {...g.kitchen} />
      {g.beds.map((b) => <Bedroom key={b.id} b={b} />)}
      {/* bathroom */}
      <Toilet x={379} y={F - 47} />
      <Basin x={300} y={F - 46} />
      <rect x="398" y={F - 46} width="23" height="40" fill="#dbe6ec" stroke="#9a968c" strokeWidth=".8" />
      <circle cx="409.500" cy={F - 26} r="2" fill="#7a868d" />

      {/* walls */}
      <WallH x1={HX0} x2={HX1} y={T} t={7} />
      <WallH x1={HX0} x2={HX1} y={F} t={7} gaps={[[96, 128]]} />
      <WallV y1={T - 3.500} y2={F + 3.500} x={HX0} t={7} />
      <WallV y1={T - 3.500} y2={F + 3.500} x={HX1} t={7} />
      <WallV y1={T} y2={F} x={250} gaps={[[T + 22, T + 46], [F - 84, F - 54]]} />
      <WallH x1={HX0} x2={250} y={F - 130} gaps={[[150, 226]]} />
      <WallV y1={T} y2={F} x={276} gaps={[...g.beds.map((b) => [b.y + b.h / 2 - 12, b.y + b.h / 2 + 12]), [F - 34, F - 14]]} />
      {g.beds.slice(1).map((b) => <WallH key={b.id} x1={276} x2={HX1} y={b.y} />)}
      <WallH x1={276} x2={HX1} y={F - 50} />

      <Door hx={96} hy={F} ex={128} ey={F} ox={96} oy={F - 32} sweep={0} />
      <Door hx={250} hy={F - 84} ex={250} ey={F - 54} ox={220} oy={F - 84} sweep={1} />
      <Door hx={250} hy={T + 22} ex={250} ey={T + 46} ox={226} oy={T + 22} sweep={1} />
      {g.beds.map((b) => <Door key={b.id} hx={276} hy={b.y + b.h / 2 - 12} ex={276} ey={b.y + b.h / 2 + 12} ox={298} oy={b.y + b.h / 2 - 12} sweep={0} />)}
      <Door hx={276} hy={F - 34} ex={276} ey={F - 14} ox={296} oy={F - 34} sweep={0} />

      <Win x={120} y={T - 3} w={50} h={6} />
      <Win x={330} y={T - 3} w={50} h={6} />
      <Win x={150} y={F - 3} w={70} h={6} />
      <Win x={61} y={T + 22} w={6} h={34} />
      {g.beds.map((b) => <Win key={b.id} x={HX1 - 3} y={b.y + b.h / 2 - 14} w={6} h={28} />)}

      <RoomLabel x={70} y={F - 118}>Living room</RoomLabel>
      <RoomLabel x={70} y={F - 136}>Kitchen and dining</RoomLabel>
      {g.beds.map((b) => <RoomLabel key={b.id} x={b.x + 6} y={b.y + b.h - 6}>{b.name}</RoomLabel>)}

      {/* plot wall and gate */}
      <g fill="#5a564f">
        <rect x={PX0 - 4} y={PY0 - 4} width={PX1 - PX0 + 8} height="8" />
        <rect x={PX0 - 4} y={PY0 - 4} width="8" height={PY1 - PY0 + 8} />
        <rect x={PX1 - 4} y={PY0 - 4} width="8" height={PY1 - PY0 + 8} />
        <rect x={PX0 - 4} y={PY1 - 4} width={200 - PX0 + 4} height="8" />
        <rect x="280" y={PY1 - 4} width={PX1 - 280 + 4} height="8" />
      </g>
      <g fill="#6d6962" stroke="#3f3c37" strokeWidth="1">
        {[[PX0, PY0], [PX1, PY0], [PX0, PY1], [PX1, PY1], [200, PY1], [280, PY1]].map(([x, y], i) => <rect key={i} x={x - 8} y={y - 8} width="16" height="16" />)}
      </g>
      <rect x="208" y={PY1 - 3} width="64" height="6" fill="#2b2b2b" />
      <line x1="240" y1={PY1 - 4} x2="240" y2={PY1 + 4} stroke="#ffb000" strokeWidth="1.5" />
    </g>
  );
}

export default {
  id: "home",
  label: "Home with rooms",
  tagline: "Compound, house and the rooms you choose",
  size: [480, 580],
  spots,
  Scene,
  defaults: { bedrooms: 2 },
};
