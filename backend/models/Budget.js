import mongoose from "mongoose";

const { Schema } = mongoose;

const BudgetSchema = new Schema({
  userEmail: { type: String, required: true, index: true },
  budget: {
    income: { type: Number, default: 0 },
    bills: { type: Number, default: 0 },
    food: { type: Number, default: 0 },
    transport: { type: Number, default: 0 },
    subscriptions: { type: Number, default: 0 },
    misc: { type: Number, default: 0 },
  },
  clientId: { type: String },
  syncedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model("Budget", BudgetSchema);
