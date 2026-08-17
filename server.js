const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./src/config/db");

dotenv.config();

const app = express();

const Shiproutes = require("./src/routes/Shiproutes");
// middle wares
app.use(cors());
app.use(express.json());

// database
connectDB();

// start serever
app.get("/", (req, res) => {
  res.send("Welcome to the API");
});

//health check
app.use("/", Shiproutes);

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, (req, res) => {
  console.log(`Server running on port ${PORT}`);
});
