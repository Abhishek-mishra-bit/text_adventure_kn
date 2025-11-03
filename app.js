require("dotenv").config();
const express = require("express");
const path = require("path");
const sequelize = require("./config/database");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Test DB connection
sequelize
  .authenticate()
  .then(() => console.log("Database connected..."))
  .catch((err) => console.log("Error: " + err));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "auth.html"));
});

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/rooms", require("./routes/rooms"));
app.use("/api/game", require("./routes/game"));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
