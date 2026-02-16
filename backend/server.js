const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Connect to MongoDB using service name "mongo"
mongoose.connect("mongodb://mongo:27017/mydb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend connected to MongoDB!");
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});

