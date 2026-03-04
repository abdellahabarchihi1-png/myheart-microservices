import { useAuth } from "../context/AuthContext";

const allCards = {
  patient: [
    { icon: "📅", title: "Mes Rendez-vous",  desc: "Planifier et suivre mes RDV",      path: "/appointments", color: "#2ecc71" },
    { icon: "💰", title: "Mes Factures",      desc: "Historique et paiements",          path: "/billing",      color: "#e67e22" },
  ],
  doctor: [
    { icon: "👤", title: "Patients",          desc: "Consulter les dossiers patients",  path: "/patients",     color: "#3498db" },
    { icon: "📅", title: "Rendez-vous",       desc: "Gérer mes consultations",          path: "/appointments", color: "#2ecc71" },
    { icon: "💊", title: "Prescriptions",     desc: "Gérer les ordonnances",            path: "/prescriptions",color: "#9b59b6" },
    { icon: "🔬", title: "Laboratoire",       desc: "Résultats des analyses",           path: "/laboratory",   color: "#1abc9c" },
  ],
  admin: [
    { icon: "👤", title: "Patients",          desc: "Gérer les dossiers patients",      path: "/patients",     color: "#3498db" },
    { icon: "📅", title: "Rendez-vous",       desc: "Planifier et suivre les RDV",      path: "/appointments", color: "#2ecc71" },
    { icon: "💰", title: "Factures",          desc: "Historique et paiements",          path: "/billing",      color: "#e67e22" },
    { icon: "💊", title: "Prescriptions",     desc: "Gérer les ordonnances",            path: "/prescriptions",color: "#9b59b6" },
    { icon: "🔬", title: "Laboratoire",       desc: "Résultats des analyses",           path: "/laboratory",   color: "#1abc9c" },
  ],
};

const roleLabels = {
  patient: { label: "Patient",  color: "#3498db" },
  doctor:  { label: "Médecin",  color: "#2ecc71" },
  admin:   { label: "Admin",    color: "#e74c3c" },
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const role  = user?.role || "patient";
  const cards = allCards[role] || allCards.patient;
  const badge = roleLabels[role] || { label: role, color: "#888" };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8" }}>
      <header style={s.header}>
        <span style={s.logo}>❤️ MyHeart</span>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ color: "#ccc", fontSize: 14 }}>
            Bonjour <strong style={{ color: "#fff" }}>{user?.name}</strong>
            <span style={{ ...s.badge, background: badge.color }}>{badge.label}</span>
          </span>
          <button onClick={logout} style={s.logout}>Déconnexion</button>
        </div>
      </header>

      <main style={{ padding: 32 }}>
        <h2 style={{ color: "#2c3e50", marginBottom: 8 }}>Tableau de bord</h2>
        <p style={{ color: "#888", marginBottom: 24, fontSize: 14 }}>
          {role === "patient" && "Bienvenue ! Gérez vos rendez-vous et consultez vos factures."}
          {role === "doctor"  && "Bienvenue Docteur ! Consultez vos patients et gérez vos consultations."}
          {role === "admin"   && "Bienvenue Admin ! Accès complet à toutes les fonctionnalités."}
        </p>

        <div style={s.grid}>
          {cards.map(c => (
            <div
              key={c.path}
              style={{ ...s.card, borderTop: `4px solid ${c.color}` }}
              onClick={() => window.location.href = c.path}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ fontSize: 36, marginBottom: 12 }}>{c.icon}</div>
              <h3 style={{ color: c.color, marginBottom: 6, fontSize: 16 }}>{c.title}</h3>
              <p style={{ color: "#888", fontSize: 13, lineHeight: 1.4 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

const s = {
  header: { background: "#2c3e50", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  logo:   { color: "#fff", fontSize: 22, fontWeight: "bold" },
  badge:  { color: "#fff", padding: "2px 10px", borderRadius: 10, fontSize: 11, marginLeft: 8 },
  logout: { background: "#e74c3c", color: "#fff", border: "none", padding: "8px 16px", borderRadius: 6, cursor: "pointer" },
  grid:   { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 20 },
  card:   { background: "#fff", borderRadius: 10, padding: 24, cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,.08)", transition: "transform .2s" },
};