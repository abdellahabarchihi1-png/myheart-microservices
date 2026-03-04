import { useState, useEffect } from "react";
import { billingAPI } from "../services/api";

export default function Billing() {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    billingAPI.getAll().then(r => setBills(r.data)).catch(console.error);
  }, []);

  const pay = async (id) => {
    const { data } = await billingAPI.pay(id);
    setBills(bills.map(b => b._id === id ? data : b));
  };

  const total = bills.reduce((sum, b) => sum + b.amount, 0);
  const paid  = bills.filter(b => b.status === "paid").reduce((sum, b) => sum + b.amount, 0);

  return (
    <div style={{ padding:28 }}>
      <div style={{ display:"flex", alignItems:"center", marginBottom:20 }}>
        <button onClick={() => window.history.back()} style={s.back}>← Retour</button>
        <h2 style={{ marginLeft:12 }}>💰 Factures</h2>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:24 }}>
        {[
          { label:"Total facturé", val:`${total.toFixed(2)} €`, color:"#3498db" },
          { label:"Payé",          val:`${paid.toFixed(2)} €`,  color:"#2ecc71" },
          { label:"En attente",    val:`${(total-paid).toFixed(2)} €`, color:"#e67e22" },
        ].map(stat => (
          <div key={stat.label} style={{ background:"#fff", padding:16, borderRadius:8, boxShadow:"0 2px 6px rgba(0,0,0,.07)", borderTop:`4px solid ${stat.color}` }}>
            <p style={{ color:"#888", fontSize:12, marginBottom:4 }}>{stat.label}</p>
            <p style={{ color:stat.color, fontSize:22, fontWeight:"bold" }}>{stat.val}</p>
          </div>
        ))}
      </div>

      <table style={s.table}>
        <thead><tr style={s.thead}>
          {["Description","Montant","Statut","Date","Action"].map(h=><th key={h} style={s.th}>{h}</th>)}
        </tr></thead>
        <tbody>
          {bills.map(b => (
            <tr key={b._id} style={{ borderBottom:"1px solid #f0f0f0" }}>
              <td style={s.td}>{b.description}</td>
              <td style={s.td}><strong>{b.amount} €</strong></td>
              <td style={s.td}>
                <span style={{ background: b.status==="paid"?"#2ecc71":"#e67e22", color:"#fff", padding:"3px 10px", borderRadius:10, fontSize:12 }}>{b.status}</span>
              </td>
              <td style={s.td}>{new Date(b.createdAt).toLocaleDateString("fr-FR")}</td>
              <td style={s.td}>
                {b.status === "pending" && <button onClick={() => pay(b._id)} style={s.payBtn}>💳 Payer</button>}
                {b.status === "paid"    && <span style={{ color:"#2ecc71", fontSize:13 }}>✅ Payé</span>}
              </td>
            </tr>
          ))}
          {!bills.length && <tr><td colSpan={5} style={{textAlign:"center",padding:20,color:"#aaa"}}>Aucune facture</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

const s = {
  back:   { background:"none", border:"1px solid #ddd", padding:"6px 12px", borderRadius:6, cursor:"pointer" },
  table:  { width:"100%", borderCollapse:"collapse", background:"#fff", borderRadius:8, overflow:"hidden", boxShadow:"0 2px 8px rgba(0,0,0,.07)" },
  thead:  { background:"#2c3e50" },
  th:     { padding:"12px 14px", color:"#fff", textAlign:"left" },
  td:     { padding:"11px 14px" },
  payBtn: { background:"#3498db", color:"#fff", border:"none", padding:"6px 14px", borderRadius:6, cursor:"pointer", fontSize:13 },
};
