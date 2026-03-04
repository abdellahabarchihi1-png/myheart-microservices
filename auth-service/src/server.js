const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Auth MongoDB connected"))
  .catch(err => console.log(err));

app.use("/auth", require("./routes/authRoutes"));

app.get("/health", (req, res) => res.json({ status: "Auth Service OK" }));

app.listen(process.env.PORT || 5000, () => {
  console.log(`Auth Service running on port ${process.env.PORT || 5000}`);
});
