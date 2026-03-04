const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Billing MongoDB connected"))
  .catch(err => console.log(err));

app.use("/billing", require("./routes/billingRoutes"));

app.get("/health", (req, res) => res.json({ status: "Billing Service OK" }));

app.listen(process.env.PORT || 5003, () => {
  console.log(`Billing Service running on port ${process.env.PORT || 5003}`);
});
