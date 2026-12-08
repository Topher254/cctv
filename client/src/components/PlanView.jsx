import { useId, useMemo } from "react";
import { Defs } from "../plans/parts.jsx";
import { sector } from "../plans/geo.js";
import "../plans-extra.css";

const reduced =
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function Glyph({ s }) {
  if (s.camera === "bullet") {
    return (
      <g transform={`rotate(${s.dir.toFixed(1)})`} filter="url(#p-shadow)">
        <rect x="-9" y="-4.500" width="14" height="9" rx="2" fill="#111" />
        <rect x="4" y="-3.300" width="6" height="6.600" rx="1.200" fill="#ffb000" />
        <rect x="-6" y="-1.500" width="7" height="3" rx="1" fill="#3a3a3a" />
      </g>
    );
  }
  const a = (s.dir * Math.PI) / 180;
  return (
    <g filter="url(#p-shadow)">
      <circle r={s.camera === "vandal" ? 9.500 : 8.500} fill="#f4f4f2" stroke="#111" strokeWidth="1.600" />
      <circle r="5.200" fill="#111" />
      <circle cx={Math.cos(a) * 2.200} cy={Math.sin(a) * 2.200} r="2.200" fill="#ffb000" />
    </g>
  );
}

/**
 * layout: one of the plans, params: its options (for example bedrooms),
 * picks: array of selected spot ids, onToggle(spotId): leave out for a still picture.
 */
export default function PlanView({ layout, params, picks, onToggle, label = "Property plan" }) {
  const uid = useId().replace(/:/g, "");
  const [W, H] = layout.size;
  const spots = useMemo(() => layout.spots(params), [layout, params]);
  const picked = new Set(picks);
  const interactive = typeof onToggle === "function";
  const Scene = layout.Scene;

  return (
    <svg className="plan" viewBox={`0 0 ${W} ${H}`} role="group" aria-label={label}>
      <Defs />
      <defs>
        {spots.map((s) => (
          <g key={s.id}>
            <clipPath id={`${uid}-c-${s.id}`}>
              <path d={s.clipD} clipRule="evenodd" />
            </clipPath>
            <radialGradient id={`${uid}-g-${s.id}`} gradientUnits="userSpaceOnUse" cx={s.x} cy={s.y} r={s.range}>
              <stop offset="0" stopColor="#ffb000" stopOpacity=".78" />
              <stop offset=".55" stopColor="#ffb000" stopOpacity=".34" />
              <stop offset="1" stopColor="#ffb000" stopOpacity=".08" />
            </radialGradient>
          </g>
        ))}
      </defs>

      <Scene params={params} />

      {spots.filter((s) => picked.has(s.id) && !s.room).map((s) => (
        <g key={s.id} clipPath={`url(#${uid}-c-${s.id})`} style={{ pointerEvents: "none" }}>
          <path d={sector(s.x, s.y, s.dir, s.fov, s.range)} fill={`url(#${uid}-g-${s.id})`} />
          <path d={sector(s.x, s.y, s.dir, s.fov, s.range)} fill="none" stroke="#ffb000" strokeWidth="1.300" strokeOpacity=".95" />
          {!reduced && (
            <g transform={`translate(${s.x} ${s.y}) rotate(${s.dir.toFixed(1)})`}>
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values={`${-s.fov / 2 + 6};${s.fov / 2 - 6};${-s.fov / 2 + 6}`}
                  keyTimes="0;.5;1"
                  calcMode="spline"
                  keySplines=".45 0 .55 1;.45 0 .55 1"
                  dur="5s"
                  repeatCount="indefinite"
                />
                <line x1="8" y1="0" x2={s.range} y2="0" stroke="#fff" strokeOpacity=".8" strokeWidth="1.500" />
              </g>
            </g>
          )}
        </g>
      ))}

      {spots.map((s) => {
        const on = picked.has(s.id);
        if (!interactive && !on) return null;
        const props = interactive
          ? {
              role: "button",
              tabIndex: 0,
              "aria-pressed": on,
              "aria-label": `${s.name}, ${s.location}`,
              onClick: () => onToggle(s.id),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onToggle(s.id);
                }
              },
            }
          : { "aria-hidden": true };
        if (s.room) {
          // A blank room: no pin. The whole room lights up when a camera is on.
          return (
            <g key={s.id} className={"room" + (on ? " on" : "") + (interactive ? " tap" : "")} {...props}>
              <title>{s.name}</title>
              <rect
                className="room-hit" x={s.hit.x} y={s.hit.y} width={s.hit.w} height={s.hit.h}
                fill={on ? "rgba(255,176,0,.52)" : "transparent"} stroke={on ? "#ffb000" : "none"} strokeWidth="2"
              />
              {on && (
                <g transform={`translate(${s.x} ${s.y}) scale(.75)`} style={{ pointerEvents: "none" }}>
                  <Glyph s={s} />
                </g>
              )}
            </g>
          );
        }
        return (
          <g key={s.id} className={"spot" + (on ? " on" : "") + (interactive ? " tap" : "")} {...props}>
            <title>{s.name}</title>
            {s.hit ? (
              <rect className="spot-hit" x={s.hit.x} y={s.hit.y} width={s.hit.w} height={s.hit.h} />
            ) : (
              <circle className="spot-hit" cx={s.x} cy={s.y} r="17" />
            )}
            <g transform={`translate(${s.x} ${s.y})`} style={{ pointerEvents: "none" }}>
              {on ? (
                <Glyph s={s} />
              ) : (
                <>
                  <circle className="ping" r="11" />
                  <circle r="9" fill="#fff" stroke="#000" strokeWidth="1.600" />
                  <path d="M-4 0H4M0 -4V4" stroke="#000" strokeWidth="2" />
                </>
              )}
            </g>
          </g>
        );
      })}
    </svg>
  );
}