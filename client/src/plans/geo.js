const RAD = Math.PI / 180;
const f = (n) => n.toFixed(1);

// Pie slice for a camera's field of view. dir: 0 = east, 90 = down the page, -90 = up.
export const sector = (x, y, dir, fov, r) => {
  const a1 = (dir - fov / 2) * RAD;
  const a2 = (dir + fov / 2) * RAD;
  return `M${f(x)} ${f(y)} L${f(x + r * Math.cos(a1))} ${f(y + r * Math.sin(a1))} A${r} ${r} 0 0 1 ${f(x + r * Math.cos(a2))} ${f(y + r * Math.sin(a2))} Z`;
};

export const rectD = (x, y, w, h) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
export const aim = (x, y, tx, ty) => Math.atan2(ty - y, tx - x) / RAD;
export const dist = (x, y, tx, ty) => Math.hypot(tx - x, ty - y);

// A ceiling dome in one corner of a room, looking at the middle. Tapping anywhere in the room selects it.
export function roomDome(id, name, [x, y, w, h], corner, opts = {}) {
  const inset = opts.inset ?? 8;
  const px = corner.includes("l") ? x + inset : x + w - inset;
  const py = corner.includes("t") ? y + inset : y + h - inset;
  return {
    id,
    name,
    group: "Inside",
    location: "inside",
    camera: "dome",
    x: px,
    y: py,
    dir: aim(px, py, x + w / 2, y + h / 2),
    fov: opts.fov ?? 110,
    range: Math.hypot(w, h) * 1.02,
    clipD: rectD(x, y, w, h),
    hit: { x, y, w, h },
  };
}

// An outdoor camera. Give either dir or aim:[tx,ty].
export function outCam(id, name, camera, x, y, o) {
  const dir = o.aim ? aim(x, y, o.aim[0], o.aim[1]) : o.dir;
  return {
    id,
    name,
    group: "Outside",
    location: "outside",
    camera,
    x,
    y,
    dir,
    fov: o.fov ?? 90,
    range: o.range ?? 120,
    clipD: o.clipD,
  };
}
