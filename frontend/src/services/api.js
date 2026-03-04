import axios from 'axios';

const getToken = () => localStorage.getItem('token');
const headers  = () => ({ Authorization: `Bearer ${getToken()}` });

// ── Auth Service (port 8086) ─────────────────────────────
export const authAPI = {
  login:    (data) => axios.post('http://localhost:8086/auth/login', data),
  register: (data) => axios.post('http://localhost:8086/auth/register', data),
};

// ── Patient Service (port 8081) ──────────────────────────
export const patientAPI = {
  getAll:  ()         => axios.get('http://localhost:8081/patients',       { headers: headers() }),
  getById: (id)       => axios.get(`http://localhost:8081/patients/${id}`, { headers: headers() }),
  create:  (data)     => axios.post('http://localhost:8081/patients', data, { headers: headers() }),
  update:  (id, data) => axios.put(`http://localhost:8081/patients/${id}`, data, { headers: headers() }),
  delete:  (id)       => axios.delete(`http://localhost:8081/patients/${id}`, { headers: headers() }),
};

// ── Appointment Service (port 8082) ──────────────────────
export const appointmentAPI = {
  getAll:  ()         => axios.get('http://localhost:8082/appointments',        { headers: headers() }),
  create:  (data)     => axios.post('http://localhost:8082/appointments', data,  { headers: headers() }),
  update:  (id, data) => axios.put(`http://localhost:8082/appointments/${id}`, data, { headers: headers() }),
};

// ── Billing Service (port 8083) ──────────────────────────
export const billingAPI = {
  getAll: ()   => axios.get('http://localhost:8083/billing',           { headers: headers() }),
  pay:    (id) => axios.put(`http://localhost:8083/billing/${id}/pay`, {}, { headers: headers() }),
};

// ── Prescription Service (port 8084) ─────────────────────
export const prescriptionAPI = {
  getAll:  ()     => axios.get('http://localhost:8084/api/prescriptions',          { headers: headers() }),
  create:  (data) => axios.post('http://localhost:8084/api/prescriptions', data,    { headers: headers() }),
  delete:  (id)   => axios.delete(`http://localhost:8084/api/prescriptions/${id}`, { headers: headers() }),
};

// ── Laboratory Service (port 8085) ───────────────────────
export const labAPI = {
  getAll:  ()     => axios.get('http://localhost:8085/api/lab',       { headers: headers() }),
  create:  (data) => axios.post('http://localhost:8085/api/lab', data, { headers: headers() }),
  delete:  (id)   => axios.delete(`http://localhost:8085/api/lab/${id}`, { headers: headers() }),
};