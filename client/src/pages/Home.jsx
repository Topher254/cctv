import { Link } from "react-router-dom";
import CctvMonitor from "../components/CctvMonitor.jsx";
import PlanView from "../components/PlanView.jsx";
import { buildQuote } from "../../../server/pricing.js";
import { PACKAGES, layoutById, picksToAreas } from "../plans/index.js";
import { kes } from "../api.js";

const includes = [
  ["Cameras for each place", "Weatherproof bullet cameras with night vision for outside, discreet domes for inside."],
  ["A recorder and disk that fit", "The recorder and hard disk are sized to the number of cameras, so recordings are kept for about two weeks."],
  ["Cables and power", "Enough cable and power supplies for every camera, counted for inside and outside runs."],
  ["A PDF you can keep", "An itemised quotation with your quotation number. Show it to anyone, and we keep a copy."],
];

export default function Home() {
  const priced = PACKAGES.map((p) => ({ ...p, quote: buildQuote(picksToAreas(p.layout, p.params, p.picks), p.quality) }));

  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="display">Every corner covered. Priced in a minute.</h1>
            <p className="lede">
              Pick the places you want to watch, inside or outside. You get the right cameras, the full
              equipment price and a PDF quotation. If you want it installed, a technician comes to you.
            </p>
            <div className="hero-actions">
              <Link to="/quote" className="btn btn-amber btn-big">Get a quote</Link>
              <Link to="/how-it-works" className="btn btn-line-light btn-big">See how it works</Link>
            </div>
          </div>
          <CctvMonitor />
        </div>
        <div className="wrap">
          <ul className="facts">
            <li><b>Full HD or Ultra HD</b><span>Choose 2MP or 5MP pictures</span></li>
            <li><b>Night vision outside</b><span>Weatherproof cameras for gates and yards</span></li>
            <li><b>Technician near you</b><span>Installation priced by your location</span></li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h-lg">What your quotation includes</h2>
          <div className="cols4">
            {includes.map(([t, d]) => (
              <div key={t} className="col">
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div className="split-plan">
            <PlanView layout={layoutById.home} params={{ bedrooms: 2 }} picks={["gate", "front-door", "backyard", "side-left", "living", "kitchen", "master", "bed1"]} label="Sample house plan with cameras and what they see" />
          </div>
          <div className="split-copy">
            <h2 className="h-lg">Tap a room. See what the camera sees.</h2>
            <p className="lede">
              The quote page is a plan of your property. Tap the gate, the living room, the master bedroom,
              wherever you worry. A camera appears and the yellow area shows exactly what it will see. The price updates as you go.
            </p>
            <Link to="/quote" className="btn btn-amber btn-big">Plan your cameras</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h-lg">Typical setups and what they cost</h2>
          <p className="lede lede-dark">Equipment prices from our current price list. Open one to see where each camera goes and adjust it to your property.</p>
          <ul className="pkgs">
            {priced.map((p) => (
              <li key={p.id} className="pkg">
                <div className="pkg-thumb">
                  <PlanView layout={layoutById[p.layout]} params={p.params} picks={p.picks} label={`${p.name} plan`} />
                </div>
                <div className="pkg-main">
                  <h3>{p.name}</h3>
                  <p>{p.blurb}</p>
                  <p className="pkg-price">
                    <strong>{kes(p.quote.subtotal)}</strong>
                    <span>{p.quote.totalCameras} cameras, {p.quality === "hd" ? "Ultra HD" : "Full HD"}</span>
                  </p>
                  <Link to="/quote" state={{ package: p.id }} className="btn btn-black">Open this setup</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-grey">
        <div className="wrap solar">
          <div>
            <h2 className="h-lg">Cameras only work when there is power.</h2>
          </div>
          <div>
            <p className="lede lede-dark">
              Invata Engineering also designs and installs solar systems. Ask your technician about running
              your cameras and recorder on solar, so they keep watching through a blackout.
            </p>
            <Link to="/solutions#solar" className="link">How CCTV and solar work together</Link>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-in">
          <h2 className="display display-sm">See your price now.</h2>
          <Link to="/quote" className="btn btn-black btn-big">Get a quote</Link>
        </div>
      </section>
    </>
  );
}