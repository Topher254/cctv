import * as C from "./catalog.js";

const clampInt = (v, min, max) => Math.min(max, Math.max(min, Math.floor(Number(v) || 0)));

/**
 * areas: [{ name, location: "inside" | "outside", cameras: number, camera?: "dome" | "bullet" | "vandal" }]
 * quality: "standard" | "hd"
 * Returns { areas, items, subtotal, totalCameras, quality } or throws Error with .status = 400
 */
export function buildQuote(areasInput, qualityInput) {
  const quality = qualityInput === "hd" ? "hd" : "standard";
  if (!Array.isArray(areasInput) || areasInput.length === 0) {
    throw Object.assign(new Error("Add at least one camera to your plan."), { status: 400 });
  }

  const areas = areasInput.slice(0, 30).map((a) => {
    const location = a?.location === "outside" ? "outside" : "inside";
    return {
      name: String(a?.name || "Camera").trim().slice(0, 60) || "Camera",
      location,
      camera: C.CAMERAS[a?.camera] ? a.camera : C.defaultCamera(location),
      cameras: clampInt(a?.cameras ?? 1, 1, 8),
    };
  });

  const byLocation = { inside: 0, outside: 0 };
  const byType = { bullet: 0, vandal: 0, dome: 0 };
  areas.forEach((a) => {
    byLocation[a.location] += a.cameras;
    byType[a.camera] += a.cameras;
  });
  const totalCameras = byLocation.inside + byLocation.outside;

  if (totalCameras > C.MAX_CAMERAS_TOTAL) {
    throw Object.assign(
      new Error(`For more than ${C.MAX_CAMERAS_TOTAL} cameras please request a custom quote.`),
      { status: 400 }
    );
  }

  const items = [];
  const add = (p, qty) => {
    if (qty > 0) items.push({ sku: p.sku, name: p.name, qty, unitPrice: p.price, total: p.price * qty });
  };

  add(C.CAMERAS.bullet[quality], byType.bullet);
  add(C.CAMERAS.vandal[quality], byType.vandal);
  add(C.CAMERAS.dome[quality], byType.dome);
  add(C.RECORDERS.find((r) => totalCameras <= r.maxCameras), 1);
  add(C.DISKS[quality].find((d) => totalCameras <= d.maxCameras), 1);
  add(C.CABLE.outside, byLocation.outside);
  add(C.CABLE.inside, byLocation.inside);
  add(C.POWER, totalCameras);

  const subtotal = items.reduce((s, i) => s + i.total, 0);
  return { areas, items, subtotal, totalCameras, quality };
}
