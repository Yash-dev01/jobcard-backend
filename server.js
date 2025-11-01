import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const filePath = "./data/tasks.json";

// Get all tasks
app.get("/api/tasks", (req, res) => {
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: "Tasks file not found" });
  }
  const data = fs.readFileSync(filePath, "utf8");
  res.json(JSON.parse(data));
});

// Update all tasks
app.post("/api/tasks/update", (req, res) => {
  fs.writeFileSync(filePath, JSON.stringify(req.body, null, 2));
  res.json({ message: "Tasks updated successfully ✅" });
});

// Health check route (for Render testing)
app.get("/", (req, res) => {
  res.send("✅ Backend running successfully on Render!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
