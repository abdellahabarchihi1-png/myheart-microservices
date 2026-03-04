import { useState, useEffect } from "react";
import { patientAPI } from "../services/api";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm]         = useState({ name:"", age:"", email:"", phone:"", bloodType:"", medicalHistory:"" });
  const [show, setShow]         = useState(false);

  useEffect(() => {
    patientAPI.getAll().then(r => setPatients(r.data)).catch(console.error);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await patientAPI.create(form);
      setPatients([...patients, data]);
      setForm({ name:"", age:"", email:"", phone:"", bloodType:"", medicalHistory:"" });
      setShow(false);
    } catch (err) { alert(err.message); }
  };

  const del = async (id) => {
    if (!window.confirm("Supprimer ce patient ?")) return;
    await patientAPI.delete(id);
    setPatients(patients.filter(p => p._id !== id));
  };

  return (
    <div style={s.page}>
      <div style={s.topbar}>
        <div>
          <button onClick={() => window.history.back()} style={s.back}>← Retour</button>
          <h2 style={{ display:"inline", marginLeft:12 }}>👤 Patients</h2>
        </div>
        <button style={s.btnGreen} onClick={() => setShow(!show)}>+ Nouveau patient</button>
      </div>

      {show && (
        <div style={s.formBox}>
          <h3 style={{ marginBottom:12 }}>Nouveau patient</h3>
          <form onSubmit={submit} style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {[["Nom","name"],["Âge","age"],["Email","email"],["Téléphone","phone"],["Groupe sanguin","bloodType"]].map(([p,k]) => (
              <input key={k} style={s.input} placeholder={p} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} required={k==="name"} />
            ))}
            <textarea style={{...s.input, gridColumn:"1/-1"}} placeholder="Antécédents médicaux" value={form.medicalHistory} onChange={e=>setForm({...form,medicalHistory:e.target.value})} rows={2} />
            <button type="submit" style={{...s.btnGreen, gridColumn:"1/-1"}}>Enregistrer</button>
          </form>
        </div>
      )}

      <table style={s.table}>
        <thead><tr style={s.thead}>
          {["Nom","Âge","Email","Téléphone","Groupe sanguin","Action"].map(h=><th key={h} style={s.th}>{h}</th>)}
        </tr></thead>
        <tbody>
          {patients.map(p => (
            <tr key={p._id} style={s.tr}>
              <td style={s.td}><strong>{p.name}</strong></td>
              <td style={s.td}>{p.age || "—"}</td>
              <td style={s.td}>{p.email || "—"}</td>
              <td style={s.td}>{p.phone || "—"}</td>
              <td style={s.td}>{p.bloodType || "—"}</td>
              <td style={s.td}><button onClick={() => del(p._id)} style={s.btnRed}>Supprimer</button></td>
            </tr>
          ))}
          {!patients.length && <tr><td colSpan={6} style={{textAlign:"center",padding:20,color:"#aaa"}}>Aucun patient</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

const s = {
  page:    { padding:28 },
  topbar:  { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 },
  back:    { background:"none", border:"1px solid #ddd", padding:"6px 12px", borderRadius:6, cursor:"pointer" },
  formBox: { background:"#fff", padding:20, borderRadius:8, marginBottom:20, boxShadow:"0 2px 8px rgba(0,0,0,.07)" },
  input:   { padding:"10px 12px", border:"1px solid #ddd", borderRadius:6, fontSize:14, width:"100%", boxSizing:"border-box" },
  btnGreen:{ background:"#2ecc71", color:"#fff", border:"none", padding:"10px 20px", borderRadius:6, cursor:"pointer" },
  btnRed:  { background:"#e74c3c", color:"#fff", border:"none", padding:"5px 12px", borderRadius:5, cursor:"pointer", fontSize:12 },
  table:   { width:"100%", borderCollapse:"collapse", background:"#fff", borderRadius:8, overflow:"hidden", boxShadow:"0 2px 8px rgba(0,0,0,.07)" },
  thead:   { background:"#2c3e50" },
  th:      { padding:"12px 14px", color:"#fff", textAlign:"left", fontWeight:600 },
  tr:      { borderBottom:"1px solid #f0f0f0" },
  td:      { padding:"11px 14px", color:"#444" },
};
