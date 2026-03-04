const mongoose = require("mongoose");

const BillSchema = new mongoose.Schema({
  appointmentId: { type: String },
  patientId:     { type: String, required: true },
  amount:        { type: Number, required: true },
  description:   { type: String },
  status:        { type: String, enum: ["pending", "paid", "cancelled"], default: "pending" },
  paidAt:        { type: Date }
}, { timestamps: true });

module.exports = mongoose.model("Bill", BillSchema);
