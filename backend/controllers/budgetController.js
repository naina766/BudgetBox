import Budget from "../models/Budget.js";

export const syncBudget = async (req, res) => {
  const { userEmail, budget, clientId } = req.body;
  if (!userEmail) return res.status(400).json({ error: "userEmail required" });

  try {
    const updated = await Budget.findOneAndUpdate(
      { userEmail },
      { budget, clientId, syncedAt: new Date() },
      { upsert: true, new: true }
    );
    res.json({ success: true, budget: updated.budget, timestamp: updated.syncedAt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

export const getLatestBudget = async (req, res) => {
  const { userEmail } = req.query;
  if (!userEmail) return res.status(400).json({ error: "userEmail required" });

  try {
    const budget = await Budget.findOne({ userEmail });
    res.json({ budget: budget?.budget || null });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
