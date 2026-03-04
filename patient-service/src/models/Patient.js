const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  name:           { type: String, required: true },
  age:            { type: Number },
  email:          { type: String },
  phone:          { type: String },
  bloodType:      { type: String },
  medicalHistory: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Patient", PatientSchema);
