require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const routes = require('./routes/labRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/lab', routes);
app.get('/health', (req, res) => res.json({ status: 'Laboratory Service OK' }));

const PORT = process.env.PORT || 8085;
mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log('✅ MongoDB connected');
  app.listen(PORT, () => console.log(`🚀 Laboratory Service on port ${PORT}`));
}).catch(console.error);
