const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Patient MongoDB connected"))
  .catch(err => console.log(err));

app.use("/patients", require("./routes/patientRoutes"));

app.get("/health", (req, res) => res.json({ status: "Patient Service OK" }));

app.listen(process.env.PORT || 5001, () => {
  console.log(`Patient Service running on port ${process.env.PORT || 5001}`);
});
