import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import qualificationsRouter from "./routes/qualifications.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.send("API up"));
app.use("/api/qualifications", qualificationsRouter);

const { MONGODB_URI, PORT = 3000 } = process.env;

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Mongo connection error:", err.message);
    process.exit(1);
  });
