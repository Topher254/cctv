import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { SITE } from "../site.js";

export default function About() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const send = async (e) => {
    e.preventDefault();
    setError("");
    setState("sending");
    try {
      await api("/contact", { method: "POST", body: JSON.stringify(form) });
      setState("sent");
    } catch (err) {
      setError(err.message);
      setState("idle");
    }
  };

  const hasDetails = SITE.phone || SITE.whatsapp || SITE.email || SITE.location;

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1 className="display">{SITE.company}</h1>
          <p className="lede">Solar solutions and CCTV installation. CCTV Poa is how we make CCTV pricing simple.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap two">
          <div>
            <h2 className="h-lg">What we do</h2>
            <p>We install CCTV cameras for homes, shops and businesses, and we design and install solar systems.</p>
            <p>Most people who want CCTV first want to know the cost. CCTV Poa answers that before anyone visits: pick your places, see the equipment price, keep the PDF.</p>
          </div>
          <div>
            <h2 className="h-lg">How we work</h2>
            <ul className="ticks">
              <li>You see the equipment price before you share anything beyond your name and phone number.</li>
              <li>Installation is priced by a technician near you, for your site.</li>
              <li>Your quotation is saved, so we can pick up where you stopped.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="band">
        <div className="wrap contact">
          <div>
            <h2 className="h-lg">Talk to us</h2>
            <p className="lede">Need more than 16 cameras, solar, or a question first? Send a message and we call you back.</p>
            {hasDetails && (
              <ul className="contact-list">
                {SITE.phone && <li><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></li>}
                {SITE.whatsapp && <li><a href={`https://wa.me/${SITE.whatsapp}`}>Chat on WhatsApp</a></li>}
                {SITE.email && <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
                {SITE.location && <li>{SITE.location}</li>}
              </ul>
            )}
            <p className="lede">Just want a CCTV price? <Link to="/quote" className="link link-light">Get a quote</Link>.</p>
          </div>

          {state === "sent" ? (
            <p className="ok" role="status">Message received. We will call you on the number you gave.</p>
          ) : (
            <form className="stack form-light" onSubmit={send}>
              <label className="f"><span>Your name</span>
                <input className="in" value={form.name} onChange={set("name")} required minLength={2} autoComplete="name" />
              </label>
              <label className="f"><span>Phone number</span>
                <input className="in" value={form.phone} onChange={set("phone")} type="tel" inputMode="tel" required autoComplete="tel" placeholder="0712 345 678" />
              </label>
              <label className="f"><span>How can we help?</span>
                <textarea className="in" rows={4} value={form.message} onChange={set("message")} required minLength={5} maxLength={1000} />
              </label>
              {error && <p className="err" role="alert">{error}</p>}
              <button className="btn btn-amber btn-big" disabled={state === "sending"}>
                {state === "sending" ? "Sending message" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
