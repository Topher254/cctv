import { useEffect, useState } from "react";
import Logo from "../components/Logo.jsx";

const fmt = (n) => Number(n || 0).toLocaleString("en-KE");
const when = (d) => new Date(d).toLocaleString("en-KE", { dateStyle: "medium", timeStyle: "short" });

export default function Admin() {
  const [key, setKey] = useState(() => {
    try { return sessionStorage.getItem("adminKey") || ""; } catch { return ""; }
  });
  const [rows, setRows] = useState(null);
  const [messages, setMessages] = useState([]);
  const [onlyTech, setOnlyTech] = useState(false);
  const [error, setError] = useState("");

  const load = async (k = key) => {
    setError("");
    const h = { "x-admin-key": k };
    const res = await fetch(`/api/admin/quotations${onlyTech ? "?technician=1" : ""}`, { headers: h });
    if (!res.ok) { setRows(null); setError("Wrong key, or the server is not running."); return; }
    try { sessionStorage.setItem("adminKey", k); } catch { /* private window */ }
    setRows(await res.json());
    const m = await fetch("/api/admin/messages", { headers: h });
    if (m.ok) setMessages(await m.json());
  };

  useEffect(() => { if (key) load(); /* eslint-disable-next-line */ }, [onlyTech]);

  const openPdf = async (ref) => {
    const res = await fetch(`/api/admin/quotations/${ref}/pdf`, { headers: { "x-admin-key": key } });
    if (res.ok) window.open(URL.createObjectURL(await res.blob()), "_blank");
  };

  return (
    <div className="admin">
      <div className="admin-head"><Logo /> <span>Admin</span></div>
      <form onSubmit={(e) => { e.preventDefault(); load(); }} className="admin-bar">
        <input className="in" type="password" placeholder="Admin key" value={key} onChange={(e) => setKey(e.target.value)} />
        <button className="btn btn-black">Open</button>
        <label className="check"><input type="checkbox" checked={onlyTech} onChange={(e) => setOnlyTech(e.target.checked)} /> Technician requests only</label>
      </form>
      {error && <p className="err">{error}</p>}

      {rows && (
        <>
          <h2 className="h-sm">Quotations ({rows.length})</h2>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Date</th><th>Ref</th><th>Customer</th><th>Phone</th><th>Cameras</th><th>Total (KES)</th><th>Downloads</th><th>Technician</th><th></th></tr></thead>
              <tbody>
                {rows.length === 0 && <tr><td colSpan={9}>No quotations yet.</td></tr>}
                {rows.map((r) => (
                  <tr key={r.ref}>
                    <td>{when(r.createdAt)}</td>
                    <td>{r.ref}</td>
                    <td>{r.customerName}</td>
                    <td><a className="link" href={`tel:${r.phone}`}>{r.phone}</a></td>
                    <td>{r.totalCameras}</td>
                    <td>{fmt(r.subtotal)}</td>
                    <td>{r.downloadCount || 0}</td>
                    <td>{r.technicianRequest ? <><span className="tag">{r.technicianRequest.status}</span> {r.technicianRequest.location}</> : "None"}</td>
                    <td><button className="link" onClick={() => openPdf(r.ref)}>Open PDF</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="h-sm" style={{ marginTop: 32 }}>Messages ({messages.length})</h2>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Date</th><th>Name</th><th>Phone</th><th>Message</th></tr></thead>
              <tbody>
                {messages.length === 0 && <tr><td colSpan={4}>No messages yet.</td></tr>}
                {messages.map((m) => (
                  <tr key={m._id}>
                    <td>{when(m.createdAt)}</td>
                    <td>{m.name}</td>
                    <td><a className="link" href={`tel:${m.phone}`}>{m.phone}</a></td>
                    <td>{m.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
