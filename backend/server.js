import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import budgetRoutes from "./routes/budgetRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const DEMO_USER = { email: "hire-me@anshumat.org", password: "HireMe@2025!" };
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    return res.json({ success: true, userEmail: email });
  }
  return res.status(401).json({ success: false, message: "Invalid credentials" });
});

app.use("/api/budget", budgetRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/budgetbox")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  })
  .catch(err => console.error("MongoDB connection error:", err));
