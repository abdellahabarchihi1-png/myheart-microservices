require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./config/db');
const routes = require('./routes/prescriptionRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/prescriptions', routes);
app.get('/health', (req, res) => res.json({ status: 'Prescription Service OK' }));

const PORT = process.env.PORT || 8084;
sequelize.sync({ alter: true }).then(() => {
  console.log('✅ Prescription DB connected');
  app.listen(PORT, () => console.log(`🚀 Prescription Service on port ${PORT}`));
}).catch(console.error);
