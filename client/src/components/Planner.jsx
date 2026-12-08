import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import PlanView from "./PlanView.jsx";
import Result from "./Result.jsx";
import { buildQuote } from "../../../server/pricing.js";
import { MAX_CAMERAS_TOTAL } from "../../../server/catalog.js";
import { LAYOUTS, PACKAGES, layoutById, picksToAreas } from "../plans/index.js";
import { api, kes } from "../api.js";

const startFor = (layoutId) => PACKAGES.find((p) => p.layout === layoutId);

export default function Planner() {
  const { state } = useLocation();
  const first = PACKAGES.find((p) => p.id === state?.package) || PACKAGES[1];
  const [layoutId, setLayoutId] = useState(first.layout);
  const [params, setParams] = useState(first.params);
  const [picks, setPicks] = useState(first.picks);
  const [quality, setQuality] = useState(first.quality);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [quote, setQuote] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const layout = layoutById[layoutId];
  const spots = useMemo(() => layout.spots(params), [layout, params]);
  const validIds = new Set(spots.map((s) => s.id));
  const chosen = picks.filter((id) => validIds.has(id));
  const chosenSpots = spots.filter((s) => chosen.includes(s.id));

  const estimate = useMemo(
    () => (chosen.length ? buildQuote(picksToAreas(layoutId, params, chosen), quality) : null),
    [layoutId, params, chosen.join("|"), quality] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const switchLayout = (id) => {
    const p = startFor(id);
    setLayoutId(id);
    setParams(p.params);
    setPicks(p.picks);
    setQuality(p.quality);
  };

  const toggle = (id) =>
    setPicks((list) => {
      const live = list.filter((x) => validIds.has(x));
      if (live.includes(id)) return live.filter((x) => x !== id);
      return live.length >= MAX_CAMERAS_TOTAL ? live : [...live, id];
    });

  // The plan's own control: the bedrooms stepper (home) or the Add room button (shop or office)
  const ctl = layout.control;
  const ctlValue = ctl ? params[ctl.key] ?? layout.defaults?.[ctl.key] ?? ctl.min : 0;
  const setControl = (n) => {
    const v = Math.max(ctl.min, Math.min(ctl.max, n));
    const next = { ...params, [ctl.key]: v };
    const live = new Set(layout.spots(next).map((s) => s.id));
    setParams(next);
    setPicks((list) => list.filter((id) => live.has(id))); // a removed room loses its camera for good
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const q = await api("/quotations", {
        method: "POST",
        body: JSON.stringify({ name, phone, quality, areas: picksToAreas(layoutId, params, chosen) }),
      });
      setQuote(q);
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (quote) return <Result quote={quote} onNew={() => setQuote(null)} />;

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Type of property">
        {LAYOUTS.map((l) => (
          <button key={l.id} role="tab" aria-selected={l.id === layoutId} className="tab" onClick={() => switchLayout(l.id)}>
            <b>{l.label}</b>
            <span>{l.tagline}</span>
          </button>
        ))}
      </div>

      <div className="planner">
        <div className="planner-plan">
          <PlanView layout={layout} params={params} picks={chosen} onToggle={toggle} label={`${layout.label} plan. Tap a room or a camera spot to switch it on.`} />
          <p className="hint">
            {layoutId === "compound"
              ? "Tap a + spot to switch a camera on. The yellow area is what it sees."
              : "Tap a + spot for the compound, or tap a room to put a camera in it. The yellow area is what it sees."}
          </p>
        </div>

        <form className="planner-panel" onSubmit={submit}>
          {ctl && (
            <div className="param">
              <div>
                <b>{ctl.title}{ctl.countLabel ? `: ${ctl.countLabel(ctlValue)}` : ""}</b>
                <span>{ctl.hint}</span>
              </div>
              {ctl.kind === "add" ? (
                <div className="param-add">
                  <button type="button" className="btn btn-amber" disabled={ctlValue >= ctl.max} onClick={() => setControl(ctlValue + 1)}>{ctl.addLabel}</button>
                  <button type="button" className="link" disabled={ctlValue <= ctl.min} onClick={() => setControl(ctlValue - 1)}>{ctl.removeLabel}</button>
                </div>
              ) : (
                <div className="stepper">
                  <button type="button" onClick={() => setControl(ctlValue - 1)} aria-label="Fewer">−</button>
                  <output>{ctlValue}</output>
                  <button type="button" onClick={() => setControl(ctlValue + 1)} aria-label="More">+</button>
                </div>
              )}
            </div>
          )}

          <fieldset className="fs">
            <legend className="h-sm">Picture quality</legend>
            <div className="choices">
              <button type="button" className="choice" aria-pressed={quality === "standard"} onClick={() => setQuality("standard")}>
                <b>Full HD</b><span>2MP. Clear and good value.</span>
              </button>
              <button type="button" className="choice" aria-pressed={quality === "hd"} onClick={() => setQuality("hd")}>
                <b>Ultra HD</b><span>5MP. Sharper faces and number plates.</span>
              </button>
            </div>
          </fieldset>

          <div>
            <div className="list-head">
              <h2 className="h-sm">Your cameras ({chosen.length} of {MAX_CAMERAS_TOTAL})</h2>
              <span>
                <button type="button" className="link" onClick={() => setPicks(spots.slice(0, MAX_CAMERAS_TOTAL).map((s) => s.id))}>All</button>
                {" / "}
                <button type="button" className="link" onClick={() => setPicks([])}>None</button>
              </span>
            </div>
            {chosenSpots.length === 0 ? (
              <p className="empty">No cameras yet. Tap the plan to add one.</p>
            ) : (
              <ul className="picked">
                {chosenSpots.map((s) => (
                  <li key={s.id}>
                    <div>
                      <b>{s.name}</b>
                      <span>{s.location === "inside" ? "Inside, dome camera" : s.camera === "vandal" ? "Outside, vandal-proof dome" : "Outside, bullet camera"}</span>
                    </div>
                    <button type="button" className="x" onClick={() => toggle(s.id)} aria-label={`Remove ${s.name}`}>×</button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="estimate" aria-live="polite">
            <span>Equipment estimate</span>
            <strong>{estimate ? kes(estimate.subtotal) : "KES 0"}</strong>
            <small>Cameras, recorder, hard disk, cables and power. Installation is priced by the technician.</small>
          </div>

          <div className="stack">
            <label className="f"><span>Your name</span>
              <input className="in" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required minLength={2} placeholder="Jane Wanjiku" />
            </label>
            <label className="f"><span>Phone number</span>
              <input className="in" value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" required placeholder="0712 345 678" />
            </label>
            {error && <p className="err" role="alert">{error}</p>}
            <button className="btn btn-amber btn-big" disabled={busy || chosen.length === 0}>
              {busy ? "Preparing your quotation" : "Get my quotation"}
            </button>
            <p className="note">We save your quotation so a technician can pick it up when you ask for one.</p>
          </div>
        </form>
      </div>
    </div>
  );
}