// server/server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

// Serve React build in production (optional)
app.use(express.static(path.join(__dirname, "../client/build")));

app.get("/api", (req, res) => {
  res.json({ message: "Server is running!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
