const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Prescription = sequelize.define('Prescription', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  patientId: {
    type: DataTypes.STRING,
    allowNull: false
  },
  doctorId: {
    type: DataTypes.STRING,
    allowNull: false
  },
  appointmentId: {
    type: DataTypes.STRING,
    allowNull: true
  },
  medications: {
    type: DataTypes.JSON,
    allowNull: false
  },
  instructions: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('active', 'dispensed', 'expired'),
    defaultValue: 'active'
  },
  expiresAt: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
}, { timestamps: true });

module.exports = Prescription;