import compound from "./compound.jsx";
import home from "./home.jsx";
import office from "./office.jsx";

export const LAYOUTS = [compound, home, office];
export const layoutById = Object.fromEntries(LAYOUTS.map((l) => [l.id, l]));

// The ready-made setups. Prices are worked out live from server/catalog.js.
export const PACKAGES = [
  {
    id: "compound",
    layout: "compound",
    name: "Full compound",
    blurb: "A bullet camera in each corner watches every wall, and a dome outside the gate sees who is at the door.",
    quality: "standard",
    params: {},
    picks: ["tl", "br", "bl-left", "bl-bottom", "gate-dome"],
  },
  {
    id: "home",
    layout: "home",
    name: "Home with rooms",
    blurb: "The full compound protection, plus a camera in the rooms you choose. Add more bedrooms as you need.",
    quality: "standard",
    params: { extra: 0 },
    picks: ["tl", "br", "bl-left", "bl-bottom", "gate-dome", "living", "kitchen", "master"],
  },
  {
    id: "office",
    layout: "office",
    name: "Shop or office",
    blurb: "The full compound protection, plus a camera on the shop floor and in the store. Add more rooms as you need.",
    quality: "standard",
    params: { extra: 0 },
    picks: ["tl", "br", "bl-left", "bl-bottom", "gate-dome", "shop", "store"],
  },
];

export const spotsFor = (layoutId, params) => layoutById[layoutId].spots(params);

// What the pricing code needs: one entry per camera
export const picksToAreas = (layoutId, params, ids) => {
  const set = new Set(ids);
  return spotsFor(layoutId, params)
    .filter((s) => set.has(s.id))
    .map((s) => ({ name: s.name, location: s.location, camera: s.camera, cameras: 1 }));
};