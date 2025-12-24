const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Todo App is running!");
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

