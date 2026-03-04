const mongoose = require('mongoose');

const labResultSchema = new mongoose.Schema({
  patientId: { type: String, required: true },
  doctorId: { type: String, required: true },
  testType: { type: String, required: true },
  testDate: { type: Date, default: Date.now },
  results: { type: mongoose.Schema.Types.Mixed },
  pdfPath: { type: String },
  status: { type: String, enum: ['pending', 'completed', 'reviewed'], default: 'pending' },
  notes: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('LabResult', labResultSchema);
