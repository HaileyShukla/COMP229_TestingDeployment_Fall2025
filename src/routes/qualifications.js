import { Router } from "express";
import Qualification from "../models/Qualifications.js";

const router = Router();

router.get("/", async (_req, res) => {
  const items = await Qualification.find().sort({ completion: -1 });
  res.json(items);
});

router.get("/:id", async (req, res) => {
  const item = await Qualification.findById(req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

router.post("/", async (req, res) => {
  try {
    const created = await Qualification.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await Qualification.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
  if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  const deleted = await Qualification.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Not found" });
  res.json({ ok: true });
});

export default router;
