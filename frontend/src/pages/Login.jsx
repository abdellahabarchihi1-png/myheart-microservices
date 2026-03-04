import { useState } from "react";
import { authAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm]   = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handle = async (e) => {
    e.preventDefault();
    try {
      const { data } = await authAPI.login(form);
      login(data.user, data.token);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de connexion");
    }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h1 style={s.logo}>❤️ MyHeart</h1>
        <h2 style={s.title}>Connexion</h2>
        {error && <div style={s.error}>{error}</div>}
        <form onSubmit={handle}>
          <input style={s.input} type="email" placeholder="Email"
            value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          <input style={s.input} type="password" placeholder="Mot de passe"
            value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          <button style={s.btn}>Se connecter</button>
        </form>
        <p style={s.link}>Pas de compte ? <a href="/register" style={{color:"#e74c3c"}}>S'inscrire</a></p>
      </div>
    </div>
  );
}

const s = {
  page:  { display:"flex", justifyContent:"center", alignItems:"center", minHeight:"100vh", background:"#f0f4f8" },
  card:  { background:"#fff", padding:40, borderRadius:12, boxShadow:"0 4px 20px rgba(0,0,0,.1)", width:360 },
  logo:  { textAlign:"center", color:"#e74c3c", fontSize:28, margin:"0 0 4px" },
  title: { textAlign:"center", color:"#2c3e50", marginBottom:20 },
  input: { display:"block", width:"100%", padding:"11px 14px", margin:"8px 0", border:"1px solid #ddd", borderRadius:7, fontSize:14, boxSizing:"border-box" },
  btn:   { width:"100%", padding:12, background:"#e74c3c", color:"#fff", border:"none", borderRadius:7, fontSize:15, cursor:"pointer", marginTop:6 },
  error: { background:"#fdecea", color:"#e74c3c", padding:"9px 12px", borderRadius:6, marginBottom:12, fontSize:13 },
  link:  { textAlign:"center", marginTop:12, fontSize:13 },
};
