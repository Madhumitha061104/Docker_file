const express = require("express");
const mysql = require("mysql");

const app = express();

const db = mysql.createConnection({
  host: "database",
  user: "testuser",
  password: "testpass",
  database: "testdb"
});

db.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err);
  } else {
    console.log("Connected to MySQL successfully");
  }
});

app.get("/", (req, res) => {
  res.send("API running");
});

app.listen(3000, () => {
  console.log("API running on port 3000");
});


