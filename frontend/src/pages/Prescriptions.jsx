import { useState, useEffect } from "react";
import { prescriptionAPI } from "../services/api";

const statusColors = {
  active:    { bg: "#2ecc71", label: "Active" },
  dispensed: { bg: "#3498db", label: "Délivrée" },
  expired:   { bg: "#e74c3c", label: "Expirée" },
};

const emptyForm = {
  patientId: "", doctorId: "", appointmentId: "",
  medications: "", instructions: "", status: "active", expiresAt: "",
};

export default function Prescriptions() {
  const [items, setItems]   = useState([]);
  const [form, setForm]     = useState(emptyForm);
  const [show, setShow]     = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState("");

  useEffect(() => {
    prescriptionAPI.getAll()
      .then(r => setItems(r.data?.data || r.data || []))
      .catch(() => setError("Impossible de charger les prescriptions."))
      .finally(() => setLoading(false));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      // medications stored as JSON array of strings
      const payload = {
        ...form,
        medications: form.medications.split(",").map(m => ({ name: m.trim() })),
      };
      const { data } = await prescriptionAPI.create(payload);
      setItems([...(Array.isArray(items) ? items : []), data?.data || data]);
      setForm(emptyForm);
      setShow(false);
    } catch (err) {
      alert("Erreur : " + (err.response?.data?.message || err.message));
    }
  };

  const del = async (id) => {
    if (!window.confirm("Supprimer cette prescription ?")) return;
    await prescriptionAPI.delete(id);
    setItems(items.filter(p => p.id !== id && p._id !== id));
  };

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.topbar}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => window.history.back()} style={s.back}>← Retour</button>
          <h2 style={{ margin: 0 }}>💊 Prescriptions</h2>
        </div>
        <button style={s.btnPurple} onClick={() => setShow(!show)}>
          {show ? "✕ Fermer" : "+ Nouvelle prescription"}
        </button>
      </div>

      {/* Formulaire */}
      {show && (
        <div style={s.formBox}>
          <h3 style={{ marginBottom: 16, color: "#9b59b6" }}>💊 Nouvelle prescription</h3>
          <form onSubmit={submit} style={s.grid2}>
            <input style={s.input} placeholder="ID Patient *"     value={form.patientId}     onChange={e => setForm({ ...form, patientId: e.target.value })}     required />
            <input style={s.input} placeholder="ID Médecin *"     value={form.doctorId}      onChange={e => setForm({ ...form, doctorId: e.target.value })}      required />
            <input style={s.input} placeholder="ID Rendez-vous"   value={form.appointmentId} onChange={e => setForm({ ...form, appointmentId: e.target.value })} />
            <input style={s.input} type="date" placeholder="Expire le" value={form.expiresAt} onChange={e => setForm({ ...form, expiresAt: e.target.value })} />
            <input
              style={{ ...s.input, gridColumn: "1/-1" }}
              placeholder="Médicaments (séparés par virgule) * ex: Amoxicilline, Ibuprofène"
              value={form.medications}
              onChange={e => setForm({ ...form, medications: e.target.value })}
              required
            />
            <textarea
              style={{ ...s.input, gridColumn: "1/-1" }}
              placeholder="Instructions (posologie, durée...)"
              value={form.instructions}
              onChange={e => setForm({ ...form, instructions: e.target.value })}
              rows={3}
            />
            <select style={s.input} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              <option value="active">Active</option>
              <option value="dispensed">Délivrée</option>
              <option value="expired">Expirée</option>
            </select>
            <button type="submit" style={{ ...s.btnPurple, gridColumn: "1/-1" }}>Enregistrer</button>
          </form>
        </div>
      )}

      {/* Contenu */}
      {loading && <p style={s.info}>Chargement...</p>}
      {error   && <p style={{ ...s.info, color: "#e74c3c" }}>{error}</p>}

      {!loading && !error && (
        <div style={{ display: "grid", gap: 14 }}>
          {items.length === 0 && <p style={s.info}>Aucune prescription enregistrée.</p>}
          {items.map(p => {
            const sid  = p.id || p._id;
            const st   = statusColors[p.status] || { bg: "#888", label: p.status };
            const meds = Array.isArray(p.medications)
              ? p.medications.map(m => m.name || m).join(", ")
              : p.medications;
            return (
              <div key={sid} style={{ ...s.card, borderLeft: `5px solid ${st.bg}` }}>
                <div style={s.cardHeader}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>💊 {meds || "—"}</span>
                    <span style={{ ...s.badge, background: st.bg }}>{st.label}</span>
                  </div>
                  <button onClick={() => del(sid)} style={s.btnRed}>Supprimer</button>
                </div>
                <div style={s.cardGrid}>
                  <span style={s.info2}>👤 Patient : <strong>{p.patientId}</strong></span>
                  <span style={s.info2}>👨‍⚕️ Médecin : <strong>{p.doctorId}</strong></span>
                  {p.expiresAt && <span style={s.info2}>📅 Expire : <strong>{p.expiresAt}</strong></span>}
                  {p.instructions && <span style={{ ...s.info2, gridColumn: "1/-1" }}>📋 {p.instructions}</span>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const s = {
  page:       { padding: 28, minHeight: "100vh", background: "#f0f4f8" },
  topbar:     { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 },
  back:       { background: "#fff", border: "1px solid #ddd", padding: "7px 14px", borderRadius: 6, cursor: "pointer" },
  btnPurple:  { background: "#9b59b6", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 7, cursor: "pointer", fontWeight: 600 },
  btnRed:     { background: "#e74c3c", color: "#fff", border: "none", padding: "5px 12px", borderRadius: 5, cursor: "pointer", fontSize: 12 },
  formBox:    { background: "#fff", padding: 24, borderRadius: 10, marginBottom: 24, boxShadow: "0 2px 10px rgba(0,0,0,.08)" },
  grid2:      { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },
  input:      { padding: "10px 12px", border: "1px solid #ddd", borderRadius: 7, fontSize: 14, width: "100%", boxSizing: "border-box" },
  card:       { background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 2px 8px rgba(0,0,0,.07)" },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  cardGrid:   { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 },
  badge:      { color: "#fff", padding: "2px 10px", borderRadius: 10, fontSize: 11, marginLeft: 10, fontWeight: 600 },
  info:       { textAlign: "center", color: "#aaa", marginTop: 30 },
  info2:      { fontSize: 13, color: "#555" },
};