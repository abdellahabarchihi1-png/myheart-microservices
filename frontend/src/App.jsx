import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login         from "./pages/Login";
import Register      from "./pages/Register";
import Dashboard     from "./pages/Dashboard";
import Patients      from "./pages/Patients";
import Appointments  from "./pages/Appointments";
import Billing       from "./pages/Billing";
import Prescriptions from "./pages/Prescriptions";
import Laboratory    from "./pages/Laboratory";

// Route accessible uniquement si connecté
const Private = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
};

// Route accessible uniquement pour certains rôles
const RoleRoute = ({ children, roles }) => {
  const { token, user } = useAuth();
  if (!token) return <Navigate to="/login" />;
  if (!roles.includes(user?.role)) return <Navigate to="/dashboard" />;
  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"             element={<Navigate to="/login" />} />
          <Route path="/login"        element={<Login />} />
          <Route path="/register"     element={<Register />} />

          <Route path="/dashboard"    element={<Private><Dashboard /></Private>} />

          {/* Patients : doctor + admin seulement */}
          <Route path="/patients"     element={<RoleRoute roles={["doctor","admin"]}><Patients /></RoleRoute>} />

          {/* Rendez-vous : tous les rôles */}
          <Route path="/appointments" element={<Private><Appointments /></Private>} />

          {/* Factures : patient + admin seulement */}
          <Route path="/billing"      element={<RoleRoute roles={["patient","admin"]}><Billing /></RoleRoute>} />

          {/* Prescriptions — doctor + admin */}
          <Route path="/prescriptions" element={<RoleRoute roles={["doctor","admin"]}><Prescriptions /></RoleRoute>} />

          {/* Laboratoire — doctor + admin */}
          <Route path="/laboratory"    element={<RoleRoute roles={["doctor","admin"]}><Laboratory /></RoleRoute>} />

          {/* Route inconnue → dashboard */}
          <Route path="*"              element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}