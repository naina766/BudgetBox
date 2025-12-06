import React from "react";
import { useBudgetStore } from "../store/budgetStore";
import PieChartBox from "../components/PieChartBox";
import { Budget } from "../types/budget";

export default function Dashboard() {
  const budget = useBudgetStore((s: { budget: any; }) => s.budget);

  const totalExpenses = Object.keys(budget).reduce((sum, key) => {
    const k = key as keyof Budget;
    if (k !== "income") sum += budget[k];
    return sum;
  }, 0);

  const burnRate = budget.income ? ((totalExpenses / budget.income) * 100).toFixed(1) : "0";
  const savingsPotential = (budget.income - totalExpenses).toFixed(2);
  const monthEndPrediction = budget.income && totalExpenses ? ((budget.income - totalExpenses) / 30).toFixed(2) : "0";

  const warnings: string[] = [];
  if (budget.food / budget.income > 0.4) warnings.push("Food > 40% of income — reduce spend next month.");
  if (budget.subscriptions / budget.income > 0.3) warnings.push("Subscriptions > 30% of income — consider cancelling unused apps.");
  if (budget.income - totalExpenses < 0) warnings.push("Expenses exceed income — adjust budget.");

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p>🔥 <strong>Burn Rate:</strong> {burnRate}%</p>
          <p>💸 <strong>Savings Potential:</strong> ₹{savingsPotential}</p>
          <p>📅 <strong>Month-End Prediction:</strong> ₹{monthEndPrediction} per day remaining</p>
          {warnings.length > 0 && (
            <div className="mt-2 text-red-600">
              <strong>⚠️ Warnings:</strong>
              <ul className="list-disc ml-5">
                {warnings.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            </div>
          )}
        </div>
        <PieChartBox />
      </div>
    </div>
  );
}
