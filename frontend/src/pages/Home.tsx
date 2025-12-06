import React from "react";
import { useBudgetStore } from "../store/budgetStore";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const CATEGORY_COLORS: Record<string, string> = {
  income: "#4ade80",
  bills: "#f87171",
  food: "#facc15",
  transport: "#60a5fa",
  subscriptions: "#a78bfa",
  misc: "#f97316",
};

const OVERSPENDING_THRESHOLD: Record<string, number> = {
  bills: 5000,
  food: 3000,
  transport: 2000,
  subscriptions: 1000,
  misc: 1500,
};

const Home: React.FC = () => {
  const {
    userEmail,
    budget,
    updateField,
    syncToServer,
    fetchFromServer,
    syncStatus,
  } = useBudgetStore();

  const totalExpenses = budget.bills + budget.food + budget.transport + budget.subscriptions + budget.misc;
  const burnRate = budget.income ? ((totalExpenses / budget.income) * 100).toFixed(1) : "0";
  const savings = budget.income - totalExpenses;

  const handleSync = async () => {
    try {
      await syncToServer();
      alert("Budget synced!");
    } catch {
      alert("Sync failed");
    }
  };

  const handleFetch = async () => {
    await fetchFromServer();
    alert("Fetched latest budget from server");
  };

  const pieData = Object.entries(budget).map(([key, value]) => ({
    name: key,
    value,
    color:
      OVERSPENDING_THRESHOLD[key] && value > OVERSPENDING_THRESHOLD[key]
        ? "#ef4444"
        : CATEGORY_COLORS[key],
  }));

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="max-w-6xl mx-auto mb-8 flex flex-col sm:flex-row justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">
          BudgetBox Dashboard
        </h1>
        <p className="text-gray-700">
          Logged in as: <span className="font-semibold">{userEmail}</span>
        </p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-1 bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4">Update Budget</h2>
          {Object.entries(budget).map(([field, value]) => (
            <div key={field} className="flex items-center justify-between mb-3">
              <label className="capitalize">{field}</label>
              <input
                type="number"
                value={value}
                onChange={(e) =>
                  updateField(field as keyof typeof budget, Number(e.target.value))
                }
                className="border border-gray-300 rounded px-2 py-1 w-24 text-right"
              />
            </div>
          ))}
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={handleSync}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Sync to Server
            </button>
            <button
              onClick={handleFetch}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Fetch Latest
            </button>
            <p className="mt-2 text-gray-600">
              Sync Status: <span className="font-semibold">{syncStatus}</span>
            </p>
          </div>
        </section>

        {/* Pie Chart */}
        <section className="lg:col-span-1 bg-white p-6 rounded shadow flex flex-col items-center">
          <h2 className="text-2xl font-semibold mb-4">Budget Breakdown</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number, name: string) => [`₹${value}`, name]} />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </section>

        {/* Analytics */}
        <section className="lg:col-span-1 bg-white p-6 rounded shadow flex flex-col gap-4">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Analytics</h2>
            <p>Burn Rate: {burnRate}%</p>
            <p>Savings Potential: ₹{savings}</p>
          </div>

          {/* Simple Rule-Based Alerts */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Warnings</h3>
            <ul className="list-disc pl-5 text-red-500">
              {budget.food > budget.income * 0.4 && <li>Food is over 40% of income</li>}
              {budget.subscriptions > budget.income * 0.3 && <li>Subscriptions are over 30% of income</li>}
              {savings < 0 && <li>Expenses exceed income!</li>}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
