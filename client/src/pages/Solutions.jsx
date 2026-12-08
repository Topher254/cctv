import { Link } from "react-router-dom";
import * as C from "../../../server/catalog.js";
import { kes } from "../api.js";

const stroke = { fill: "none", stroke: "#000", strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" };

const Icons = {
  dome: (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <path {...stroke} d="M12 62h72M20 62a28 28 0 0 1 56 0" />
      <circle cx="48" cy="50" r="9" fill="#FFB000" stroke="#000" strokeWidth="3" />
      <path {...stroke} d="M30 74h36" />
    </svg>
  ),
  bullet: (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <path {...stroke} d="M14 40h50l12 8v10H14z" />
      <circle cx="70" cy="49" r="5" fill="#FFB000" stroke="#000" strokeWidth="3" />
      <path {...stroke} d="M30 58v14M20 76h20" />
    </svg>
  ),
  recorder: (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <rect {...stroke} x="10" y="34" width="76" height="28" />
      <circle cx="24" cy="48" r="4" fill="#FFB000" stroke="#000" strokeWidth="3" />
      <path {...stroke} d="M40 48h36M20 70v8M76 70v8" />
    </svg>
  ),
  disk: (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <rect {...stroke} x="18" y="16" width="60" height="64" />
      <circle {...stroke} cx="48" cy="46" r="16" />
      <circle cx="48" cy="46" r="4" fill="#FFB000" stroke="#000" strokeWidth="3" />
      <path {...stroke} d="M62 70h8" />
    </svg>
  ),
  cable: (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <path {...stroke} d="M10 70c18 0 12-44 30-44s12 44 30 44h16" />
      <rect x="6" y="64" width="12" height="12" fill="#FFB000" stroke="#000" strokeWidth="3" />
      <rect x="78" y="64" width="12" height="12" fill="#FFB000" stroke="#000" strokeWidth="3" />
    </svg>
  ),
  sun: (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="14" fill="#FFB000" stroke="#000" strokeWidth="3" />
      <path {...stroke} d="M48 12v10M48 74v10M12 48h10M74 48h10M23 23l7 7M66 66l7 7M73 23l-7 7M30 66l-7 7" />
    </svg>
  ),
};

const parts = [
  {
    icon: "dome",
    title: "Indoor cameras",
    text: "Dome cameras sit on the ceiling and look discreet. Use them in the living room, corridor, office or shop floor.",
  },
  {
    icon: "bullet",
    title: "Outdoor cameras",
    text: "Bullet cameras are weatherproof and have night vision. Mounted in the corners of a compound they watch each wall. Use them at the gate, the front door, the parking and the backyard.",
  },
  {
    icon: "dome",
    title: "Gate dome",
    text: "Outside the gate we use a vandal-proof dome. It is hard to knock or spray, and it sees who is at the gate before they come in.",
  },
  {
    icon: "recorder",
    title: "The recorder",
    text: "Every camera sends its picture to one recorder. We pick the size by the number of cameras: 4, 8 or 16 channels.",
  },
  {
    icon: "disk",
    title: "The hard disk",
    text: "The disk stores the recordings. We size it for about two weeks of footage, and a bigger disk for Ultra HD.",
  },
  {
    icon: "cable",
    title: "Cables and power",
    text: "Each camera needs a cable run back to the recorder and its own power supply. Outside runs are longer, so we count them separately.",
  },
];

export default function Solutions() {
  const d4 = (q) => C.DISKS[q].find((d) => 4 <= d.maxCameras);
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1 className="display">What goes into a CCTV system</h1>
          <p className="lede">Six parts, each explained in plain words, so you know what you are paying for.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <ul className="parts">
            {parts.map((p) => (
              <li key={p.title}>
                <div className="part-icon">{Icons[p.icon]}</div>
                <div>
                  <h2 className="h-md">{p.title}</h2>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-grey">
        <div className="wrap">
          <h2 className="h-lg">Full HD or Ultra HD?</h2>
          <p className="lede lede-dark">Both record day and night. Ultra HD shows more detail when you zoom into a recording.</p>
          <div className="table-wrap">
            <table className="compare">
              <thead>
                <tr><th></th><th>Full HD (2MP)</th><th>Ultra HD (5MP)</th></tr>
              </thead>
              <tbody>
                <tr><th>Good for</th><td>Homes, gates, compounds</td><td>Shops, parking, number plates, faces</td></tr>
                <tr><th>Indoor camera from</th><td>{kes(C.CAMERAS.dome.standard.price)}</td><td>{kes(C.CAMERAS.dome.hd.price)}</td></tr>
                <tr><th>Outdoor camera from</th><td>{kes(C.CAMERAS.bullet.standard.price)}</td><td>{kes(C.CAMERAS.bullet.hd.price)}</td></tr>
                <tr><th>Gate dome from</th><td>{kes(C.CAMERAS.vandal.standard.price)}</td><td>{kes(C.CAMERAS.vandal.hd.price)}</td></tr>
                <tr><th>Hard disk for 4 cameras</th><td>{d4("standard").name.replace(" Surveillance Hard Disk", "")}</td><td>{d4("hd").name.replace(" Surveillance Hard Disk", "")}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap two">
          <div>
            <h2 className="h-lg">Where cameras go outside</h2>
            <ul className="ticks">
              <li>Main gate, so you see every face that comes in.</li>
              <li>Front door and back door.</li>
              <li>Parking, for vehicles and number plates.</li>
              <li>Backyard and the sides of the house.</li>
            </ul>
          </div>
          <div>
            <h2 className="h-lg">Where cameras go inside</h2>
            <ul className="ticks">
              <li>Living room, near the main entrance.</li>
              <li>Corridors that lead to bedrooms.</li>
              <li>Shop floor, till and stockroom.</li>
              <li>Office, where records and equipment are kept.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="solar" className="band">
        <div className="wrap solar-band">
          <div className="part-icon part-icon-light">{Icons.sun}</div>
          <div>
            <h2 className="h-lg">CCTV and solar work well together</h2>
            <p className="lede">
              A camera system that loses power at night is no help. Invata Engineering installs solar systems
              as well as CCTV, so your technician can size a solar and battery setup to keep the recorder and
              cameras running through a blackout. Mention it when you request a technician.
            </p>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-in">
          <h2 className="display display-sm">Ready to choose your cameras?</h2>
          <Link to="/quote" className="btn btn-black btn-big">Get a quote</Link>
        </div>
      </section>
    </>
  );
}
