const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const taskRoutes = require("./routes/tasksRoutes");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
mongoose.connect(process.env.MONGODB_URL, {
  dbName: "TaskManager",
})
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 8333;
app.listen(PORT, () => console.log(`Trying to do better ${PORT}`));