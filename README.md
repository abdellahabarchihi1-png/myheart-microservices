# ❤️ MyHeart – Microservices Node.js + MongoDB

## Architecture

| Microservice         | Port | Base de données       | Rôle                          |
|----------------------|------|-----------------------|-------------------------------|
| auth-service         | 5000 | MongoDB (authdb)      | Authentification JWT          |
| patient-service      | 5001 | MongoDB (patientdb)   | Gestion patients              |
| appointment-service  | 5002 | MongoDB (appointmentdb)| Gestion rendez-vous          |
| billing-service      | 5003 | MongoDB (billingdb)   | Facturation                   |
| frontend             | 3000 | —                     | Interface React.js            |

## Structure

```
myheart/
├── auth-service/
│   ├── src/
│   │   ├── models/User.js
│   │   ├── controllers/authController.js
│   │   ├── routes/authRoutes.js
│   │   └── server.js
│   ├── .env
│   ├── Dockerfile
│   └── package.json
├── patient-service/      (même structure)
├── appointment-service/  (même structure)
├── billing-service/      (même structure)
├── frontend/
│   ├── src/
│   │   ├── pages/       (Login, Register, Dashboard, Patients, Appointments, Billing)
│   │   ├── services/api.js
│   │   ├── context/AuthContext.jsx
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public/index.html
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml
```

## Lancer le projet

```bash
# Cloner le dépôt
git clone <votre-repo>
cd myheart

# Lancer tous les services
docker-compose up --build

# Accès
# Frontend  → http://localhost:3000
# Auth API  → http://localhost:5000/auth
# Patients  → http://localhost:5001/patients
# RDV       → http://localhost:5002/appointments
# Billing   → http://localhost:5003/billing
```

## Tests Postman

### 1. Register
```
POST http://localhost:5000/auth/register
Body: { "name": "Jean Dupont", "email": "jean@test.com", "password": "123456", "role": "patient" }
```

### 2. Login → récupérer le token
```
POST http://localhost:5000/auth/login
Body: { "email": "jean@test.com", "password": "123456" }
```

### 3. Créer un patient
```
POST http://localhost:5001/patients
Header: Authorization: Bearer <token>
Body: { "name": "Jean Dupont", "age": 35, "email": "jean@test.com", "bloodType": "A+" }
```

### 4. Créer un RDV (→ génère automatiquement une facture dans billing-service)
```
POST http://localhost:5002/appointments
Header: Authorization: Bearer <token>
Body: { "patientId": "<id>", "doctorId": "<id>", "date": "2024-12-15", "time": "10:00", "reason": "Consultation" }
```

### 5. Voir les factures
```
GET http://localhost:5003/billing
```

### 6. Payer une facture
```
PUT http://localhost:5003/billing/<id>/pay
```

## Communication inter-services

```
Appointment Service ──POST──► Billing Service
(création RDV)                 (génération facture automatique)
```
