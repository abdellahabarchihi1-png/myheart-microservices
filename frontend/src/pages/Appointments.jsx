import { useState, useEffect } from "react";
import { appointmentAPI } from "../services/api";

const statusColors = { pending:"#e67e22", confirmed:"#2ecc71", cancelled:"#e74c3c", completed:"#3498db" };

export default function Appointments() {
  const [items, setItems] = useState([]);
  const [form, setForm]   = useState({ patientId:"", doctorId:"", date:"", time:"", reason:"" });
  const [show, setShow]   = useState(false);

  useEffect(() => {
    appointmentAPI.getAll().then(r => setItems(r.data)).catch(console.error);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await appointmentAPI.create(form);
      setItems([...items, data]);
      setForm({ patientId:"", doctorId:"", date:"", time:"", reason:"" });
      setShow(false);
    } catch (err) { alert(err.message); }
  };

  const changeStatus = async (id, status) => {
    const { data } = await appointmentAPI.update(id, { status });
    setItems(items.map(i => i._id === id ? data : i));
  };

  return (
    <div style={s.page}>
      <div style={s.topbar}>
        <div>
          <button onClick={() => window.history.back()} style={s.back}>← Retour</button>
          <h2 style={{ display:"inline", marginLeft:12 }}>📅 Rendez-vous</h2>
        </div>
        <button style={s.btnGreen} onClick={() => setShow(!show)}>+ Nouveau RDV</button>
      </div>

      {show && (
        <div style={s.formBox}>
          <h3 style={{ marginBottom:12 }}>Nouveau rendez-vous <span style={{fontSize:12,color:"#888"}}>(→ génère automatiquement une facture)</span></h3>
          <form onSubmit={submit} style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <input style={s.input} placeholder="ID Patient" value={form.patientId} onChange={e=>setForm({...form,patientId:e.target.value})} required />
            <input style={s.input} placeholder="ID Médecin" value={form.doctorId} onChange={e=>setForm({...form,doctorId:e.target.value})} required />
            <input style={s.input} type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required />
            <input style={s.input} type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})} required />
            <input style={{...s.input, gridColumn:"1/-1"}} placeholder="Motif de consultation" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} />
            <button type="submit" style={{...s.btnGreen, gridColumn:"1/-1"}}>Créer le RDV</button>
          </form>
        </div>
      )}

      <div style={{ display:"grid", gap:12 }}>
        {items.map(a => (
          <div key={a._id} style={{ background:"#fff", padding:16, borderRadius:8, boxShadow:"0 2px 6px rgba(0,0,0,.06)", borderLeft:`4px solid ${statusColors[a.status]}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <strong>{a.date}</strong> à <strong>{a.time}</strong>
                <span style={{ marginLeft:12, color:"#666", fontSize:13 }}>{a.reason || "Consultation"}</span>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <span style={{ background:statusColors[a.status], color:"#fff", padding:"3px 10px", borderRadius:12, fontSize:12 }}>{a.status}</span>
                {a.status === "pending" && <button onClick={() => changeStatus(a._id, "confirmed")} style={s.btnSmall}>Confirmer</button>}
                {a.status !== "cancelled" && <button onClick={() => changeStatus(a._id, "cancelled")} style={{...s.btnSmall, background:"#e74c3c"}}>Annuler</button>}
              </div>
            </div>
          </div>
        ))}
        {!items.length && <p style={{ color:"#aaa", textAlign:"center", marginTop:20 }}>Aucun rendez-vous</p>}
      </div>
    </div>
  );
}

const s = {
  page:     { padding:28 },
  topbar:   { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 },
  back:     { background:"none", border:"1px solid #ddd", padding:"6px 12px", borderRadius:6, cursor:"pointer" },
  formBox:  { background:"#fff", padding:20, borderRadius:8, marginBottom:20, boxShadow:"0 2px 8px rgba(0,0,0,.07)" },
  input:    { padding:"10px 12px", border:"1px solid #ddd", borderRadius:6, fontSize:14, boxSizing:"border-box" },
  btnGreen: { background:"#2ecc71", color:"#fff", border:"none", padding:"10px 20px", borderRadius:6, cursor:"pointer" },
  btnSmall: { background:"#2ecc71", color:"#fff", border:"none", padding:"4px 10px", borderRadius:5, cursor:"pointer", fontSize:12 },
};
