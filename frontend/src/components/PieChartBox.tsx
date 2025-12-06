import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { useBudgetStore } from "../store/budgetStore";
import { Budget } from "../types/budget";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A855F7", "#F43F5E"];

export default function PieChartBox() {
  const budget = useBudgetStore((s: { budget: any; }) => s.budget);

  const data = (Object.keys(budget) as (keyof Budget)[])
    .filter(k => k !== "income")
    .map((k, idx) => ({ name: k, value: budget[k] }));

  return (
    <PieChart width={350} height={250}>
      <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
        {data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
}
