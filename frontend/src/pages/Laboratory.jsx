import { useState, useEffect } from "react";
import { labAPI } from "../services/api";

const statusColors = {
  pending:   { bg: "#e67e22", label: "En attente" },
  completed: { bg: "#2ecc71", label: "Complété" },
  reviewed:  { bg: "#3498db", label: "Validé" },
};

const testTypes = [
  "Numération Formule Sanguine (NFS)",
  "Glycémie",
  "Créatinine",
  "Bilan hépatique",
  "Cholestérol total",
  "TSH (Thyroïde)",
  "Urine - Analyse",
  "PCR / Sérologie",
  "Autre",
];

const emptyForm = {
  patientId: "", doctorId: "", testType: "", testDate: "",
  status: "pending", notes: "", results: "",
};

export default function Laboratory() {
  const [items, setItems]     = useState([]);
  const [form, setForm]       = useState(emptyForm);
  const [show, setShow]       = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    labAPI.getAll()
      .then(r => setItems(r.data?.data || r.data || []))
      .catch(() => setError("Impossible de charger les résultats."))
      .finally(() => setLoading(false));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, results: form.results ? { notes: form.results } : {} };
      const { data } = await labAPI.create(payload);
      setItems([...(Array.isArray(items) ? items : []), data?.data || data]);
      setForm(emptyForm);
      setShow(false);
    } catch (err) {
      alert("Erreur : " + (err.response?.data?.message || err.message));
    }
  };

  const del = async (id) => {
    if (!window.confirm("Supprimer ce résultat ?")) return;
    await labAPI.delete(id);
    setItems(items.filter(i => i._id !== id && i.id !== id));
  };

  // Stats
  const total     = items.length;
  const pending   = items.filter(i => i.status === "pending").length;
  const completed = items.filter(i => i.status === "completed").length;
  const reviewed  = items.filter(i => i.status === "reviewed").length;

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.topbar}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => window.history.back()} style={s.back}>← Retour</button>
          <h2 style={{ margin: 0 }}>🔬 Laboratoire</h2>
        </div>
        <button style={s.btnTeal} onClick={() => setShow(!show)}>
          {show ? "✕ Fermer" : "+ Nouvelle analyse"}
        </button>
      </div>

      {/* Stats */}
      <div style={s.statsGrid}>
        {[
          { label: "Total analyses", val: total,     color: "#2c3e50" },
          { label: "En attente",     val: pending,   color: "#e67e22" },
          { label: "Complétées",     val: completed, color: "#2ecc71" },
          { label: "Validées",       val: reviewed,  color: "#3498db" },
        ].map(st => (
          <div key={st.label} style={{ ...s.statCard, borderTop: `4px solid ${st.color}` }}>
            <p style={{ color: "#888", fontSize: 12, margin: "0 0 4px" }}>{st.label}</p>
            <p style={{ color: st.color, fontSize: 26, fontWeight: "bold", margin: 0 }}>{st.val}</p>
          </div>
        ))}
      </div>

      {/* Formulaire */}
      {show && (
        <div style={s.formBox}>
          <h3 style={{ marginBottom: 16, color: "#1abc9c" }}>🔬 Nouvelle analyse</h3>
          <form onSubmit={submit} style={s.grid2}>
            <input style={s.input} placeholder="ID Patient *"   value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })} required />
            <input style={s.input} placeholder="ID Médecin *"   value={form.doctorId}  onChange={e => setForm({ ...form, doctorId: e.target.value })}  required />
            <select style={s.input} value={form.testType} onChange={e => setForm({ ...form, testType: e.target.value })} required>
              <option value="">-- Type d'analyse * --</option>
              {testTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <input style={s.input} type="date" value={form.testDate} onChange={e => setForm({ ...form, testDate: e.target.value })} />
            <select style={s.input} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              <option value="pending">En attente</option>
              <option value="completed">Complété</option>
              <option value="reviewed">Validé</option>
            </select>
            <input style={s.input} placeholder="Résultats (résumé)" value={form.results} onChange={e => setForm({ ...form, results: e.target.value })} />
            <textarea
              style={{ ...s.input, gridColumn: "1/-1" }}
              placeholder="Notes / observations"
              value={form.notes}
              onChange={e => setForm({ ...form, notes: e.target.value })}
              rows={3}
            />
            <button type="submit" style={{ ...s.btnTeal, gridColumn: "1/-1" }}>Enregistrer</button>
          </form>
        </div>
      )}

      {/* Contenu */}
      {loading && <p style={s.empty}>Chargement...</p>}
      {error   && <p style={{ ...s.empty, color: "#e74c3c" }}>{error}</p>}

      {!loading && !error && (
        <div style={{ display: "grid", gap: 14 }}>
          {items.length === 0 && <p style={s.empty}>Aucune analyse enregistrée.</p>}
          {items.map(item => {
            const sid = item._id || item.id;
            const st  = statusColors[item.status] || { bg: "#888", label: item.status };
            return (
              <div key={sid} style={{ ...s.card, borderLeft: `5px solid ${st.bg}` }}>
                <div style={s.cardHeader}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>🔬 {item.testType || "—"}</span>
                    <span style={{ ...s.badge, background: st.bg }}>{st.label}</span>
                    {item.testDate && (
                      <span style={{ fontSize: 12, color: "#888", marginLeft: 10 }}>
                        📅 {new Date(item.testDate).toLocaleDateString("fr-FR")}
                      </span>
                    )}
                  </div>
                  <button onClick={() => del(sid)} style={s.btnRed}>Supprimer</button>
                </div>
                <div style={s.cardGrid}>
                  <span style={s.info2}>👤 Patient : <strong>{item.patientId}</strong></span>
                  <span style={s.info2}>👨‍⚕️ Médecin : <strong>{item.doctorId}</strong></span>
                  {item.results?.notes && (
                    <span style={{ ...s.info2, gridColumn: "1/-1" }}>📊 Résultats : {item.results.notes}</span>
                  )}
                  {item.notes && (
                    <span style={{ ...s.info2, gridColumn: "1/-1" }}>📋 Notes : {item.notes}</span>
                  )}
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
  btnTeal:    { background: "#1abc9c", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 7, cursor: "pointer", fontWeight: 600 },
  btnRed:     { background: "#e74c3c", color: "#fff", border: "none", padding: "5px 12px", borderRadius: 5, cursor: "pointer", fontSize: 12 },
  statsGrid:  { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 },
  statCard:   { background: "#fff", padding: 16, borderRadius: 10, boxShadow: "0 2px 8px rgba(0,0,0,.07)" },
  formBox:    { background: "#fff", padding: 24, borderRadius: 10, marginBottom: 24, boxShadow: "0 2px 10px rgba(0,0,0,.08)" },
  grid2:      { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },
  input:      { padding: "10px 12px", border: "1px solid #ddd", borderRadius: 7, fontSize: 14, width: "100%", boxSizing: "border-box" },
  card:       { background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 2px 8px rgba(0,0,0,.07)" },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  cardGrid:   { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 },
  badge:      { color: "#fff", padding: "2px 10px", borderRadius: 10, fontSize: 11, marginLeft: 10, fontWeight: 600 },
  empty:      { textAlign: "center", color: "#aaa", marginTop: 30 },
  info2:      { fontSize: 13, color: "#555" },
};