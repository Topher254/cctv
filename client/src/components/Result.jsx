import { useState } from "react";
import { api, kes } from "../api.js";

export default function Result({ quote, onNew }) {
  const [tech, setTech] = useState({ location: "", preferredDate: "", notes: "" });
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const request = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await api(`/quotations/${quote.ref}/technician`, { method: "POST", body: JSON.stringify(tech) });
      setSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="result">
      <div className="result-top">
        <div>
          <p className="result-ref">Quotation {quote.ref}</p>
          <p className="result-sub">Equipment for {quote.totalCameras} camera{quote.totalCameras > 1 ? "s" : ""}, prepared for {quote.customerName}</p>
        </div>
        <p className="result-total">{kes(quote.subtotal, quote.currency)}</p>
        <a className="btn btn-amber" href={`/api/quotations/${quote.ref}/pdf`}>Download PDF quotation</a>
      </div>

      <div className="result-body">
        <section>
          <h2 className="h-sm">What is included</h2>
          <table className="items">
            <thead><tr><th>Item</th><th className="n">Qty</th><th className="n">Total (KES)</th></tr></thead>
            <tbody>
              {quote.items.map((i) => (
                <tr key={i.sku}>
                  <td>{i.name}</td>
                  <td className="n">{i.qty}</td>
                  <td className="n">{i.total.toLocaleString("en-KE")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">This is the equipment price. The technician charges for installation based on where you are.</p>
        </section>

        <section>
          <h2 className="h-sm">Want it installed?</h2>
          {sent ? (
            <p className="ok" role="status">Request received. A technician will call you on {quote.phone}.</p>
          ) : (
            <form onSubmit={request} className="stack">
              <label className="f"><span>Where are you? Town and estate</span>
                <input className="in" value={tech.location} onChange={(e) => setTech({ ...tech, location: e.target.value })} required minLength={3} placeholder="Kasarani, Nairobi" />
              </label>
              <label className="f"><span>Preferred date (optional)</span>
                <input className="in" type="date" value={tech.preferredDate} onChange={(e) => setTech({ ...tech, preferredDate: e.target.value })} />
              </label>
              <label className="f"><span>Anything we should know? (optional)</span>
                <input className="in" value={tech.notes} onChange={(e) => setTech({ ...tech, notes: e.target.value })} maxLength={300} placeholder="Gate code, number of floors" />
              </label>
              {error && <p className="err" role="alert">{error}</p>}
              <button className="btn btn-black" disabled={busy}>{busy ? "Sending request" : "Request a technician"}</button>
            </form>
          )}
          <button className="btn btn-line" onClick={onNew} style={{ marginTop: 12 }}>Start a new quotation</button>
        </section>
      </div>
    </div>
  );
}
