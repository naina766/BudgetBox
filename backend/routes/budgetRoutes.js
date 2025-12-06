import express from "express";
import { syncBudget, getLatestBudget } from "../controllers/budgetController.js";

const router = express.Router();

router.post("/sync", syncBudget);
router.get("/latest", getLatestBudget);

export default router;
