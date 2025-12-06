import { useBudgetStore } from "../store/budgetStore";
import SyncButton from "../components/SyncButton";
import { Budget } from "../types/budget";

export default function BudgetForm() {
  const budget = useBudgetStore((s) => s.budget);
  const updateField = useBudgetStore((s) => s.updateField);

  const handleChange = (field: keyof Budget, value: string) => {
    const num = parseFloat(value);
    updateField(field, isNaN(num) ? 0 : num);
  };

  const budgetKeys: (keyof Budget)[] = ["income", "bills", "food", "transport", "subscriptions", "misc"];

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Monthly Budget</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {budgetKeys.map((key) => (
          <div key={key}>
            <label className="block text-sm font-medium capitalize">{key}</label>
            <input
              type="number"
              value={budget[key]}
              onChange={(e) => handleChange(key, e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-end">
        <SyncButton />
      </div>
    </div>
  );
}
