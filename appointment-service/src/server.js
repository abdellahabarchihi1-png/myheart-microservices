const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Appointment MongoDB connected"))
  .catch(err => console.log(err));

app.use("/appointments", require("./routes/appointmentRoutes"));

app.get("/health", (req, res) => res.json({ status: "Appointment Service OK" }));

app.listen(process.env.PORT || 5002, () => {
  console.log(`Appointment Service running on port ${process.env.PORT || 5002}`);
});
