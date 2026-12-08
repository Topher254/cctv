import { RoomLabel, WallH, WallV } from "./parts.jsx";
import { BUILDING as B, CompoundGround, CompoundWall, outsideSpots, roomArea } from "./compoundBase.jsx";

// A small shop or office: the shop floor at the front, the store at the back. The customer can add more rooms.
const MAX_EXTRA = 4;
const BACK_H = 70; // height of the back row
const EXTRA_NAMES = ["Office", "Room 3", "Room 4", "Room 5"];

export const clampExtra = (n) => Math.max(0, Math.min(MAX_EXTRA, Math.round(Number(n) || 0)));

export function geo(extra) {
  const E = clampExtra(extra);
  const n = 1 + E;
  const w = B.w / n;
  return {
    n,
    sy: B.y + BACK_H,
    shop: { x: B.x, y: B.y + BACK_H, w: B.w, h: B.h - BACK_H },
    back: Array.from({ length: n }, (_, i) => ({
      id: i === 0 ? "store" : `room${i + 1}`,
      name: i === 0 ? "Store" : EXTRA_NAMES[i - 1],
      x: B.x + i * w, y: B.y, w, h: BACK_H,
    })),
  };
}

const r4 = (r) => [r.x, r.y, r.w, r.h];

function spots(params = {}) {
  const g = geo(params.extra);
  return [
    ...outsideSpots(B),
    roomArea("shop", "Shop floor", r4(g.shop)),
    ...g.back.map((r) => roomArea(r.id, r.name, r4(r))),
  ];
}

function Scene({ params = {} }) {
  const g = geo(params.extra);
  const bottom = B.y + B.h;
  return (
    <g style={{ pointerEvents: "none" }}>
      <CompoundGround />

      <rect x={B.x + 6} y={B.y + 8} width={B.w} height={B.h} fill="#000" opacity=".3" filter="url(#p-blur)" />
      <rect x={B.x} y={B.y} width={B.w} height={B.h} fill="#f3f0e8" />
      {g.back.map((r, i) => i % 2 === 0 && <rect key={r.id} x={r.x} y={r.y} width={r.w} height={r.h} fill="#eceae3" />)}

      <WallH x1={B.x} x2={B.x + B.w} y={B.y} t={7} />
      <WallH x1={B.x} x2={B.x + B.w} y={bottom} t={7} gaps={[[214, 266]]} />
      <WallV y1={B.y - 3.5} y2={bottom + 3.5} x={B.x} t={7} />
      <WallV y1={B.y - 3.5} y2={bottom + 3.5} x={B.x + B.w} t={7} />

      {/* wall between the shop and the back rooms, with a doorway into each room */}
      <WallH x1={B.x} x2={B.x + B.w} y={g.sy} gaps={g.back.map((r) => [r.x + r.w / 2 - 10, r.x + r.w / 2 + 10])} />
      {g.back.slice(1).map((r) => <WallV key={r.id} y1={B.y} y2={g.sy} x={r.x} />)}

      <RoomLabel x={B.x + B.w / 2} y={g.shop.y + g.shop.h / 2 + 3} anchor="middle">Shop floor</RoomLabel>
      {g.back.map((r) => <RoomLabel key={r.id} x={r.x + r.w / 2} y={r.y + r.h / 2 + 3} anchor="middle">{r.name}</RoomLabel>)}

      <CompoundWall />
    </g>
  );
}

export default {
  id: "office",
  label: "Shop or office",
  tagline: "The compound plus shop floor, store and rooms you add",
  size: [480, 580],
  spots,
  Scene,
  defaults: { extra: 0 },
  control: {
    key: "extra",
    kind: "add",
    min: 0,
    max: MAX_EXTRA,
    title: "Rooms",
    hint: "Shop floor and store are drawn. Add another room, then tap it to put a camera inside.",
    addLabel: "+ Add room",
    removeLabel: "Remove last room",
    countLabel: (v) => `${v + 2}`,
  },
};