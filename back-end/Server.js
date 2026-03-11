const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const cors = require('cors');
const taskRoutes = require("./routes/Taskroutes");

// 1. Initialize the app FIRST
const app = express();

// 2. Middleware (Always put CORS and JSON first)
app.use(cors()); 
app.use(express.json());

app.use((req, res, next) => {
  console.log("Path: " + req.path + " | Method: " + req.method);
  next();
});

// 3. Routes
app.use("/api/tasks", taskRoutes);

// 4. Database Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log("DATABASE CONNECTED SUCCESSFULLY. LISTENING ON " + process.env.PORT);
    });
  })
  .catch((error) => console.log("Connection Error:", error));