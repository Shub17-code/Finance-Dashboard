import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Insights() {
  const { transactions } = useContext(AppContext);

  const expenses = transactions.filter((t) => t.type === "expense");

  if (transactions.length === 0) {
    return (
      <p className="text-center text-gray-500">No insights available 📭</p>
    );
  }

  // Category totals
  const categoryTotals = {};
  expenses.forEach((tx) => {
    categoryTotals[tx.category] =
      (categoryTotals[tx.category] || 0) + tx.amount;
  });

  const highest = Object.keys(categoryTotals).reduce((a, b) =>
    categoryTotals[a] > categoryTotals[b] ? a : b,
  );

  const totalExpense = expenses.reduce((a, b) => a + b.amount, 0);
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const savings = totalIncome - totalExpense;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Insights</h1>

      <div className="grid grid-cols-3 gap-6">
        {/* Highest Spending */}
        <div className="bg-white p-5 rounded shadow hover:shadow-lg transition">
          <h2 className="text-sm text-gray-500">Top Expense</h2>
          <p className="text-xl font-semibold mt-2">{highest}</p>
        </div>

        {/* Total Expense */}
        <div className="bg-white p-5 rounded shadow hover:shadow-lg transition">
          <h2 className="text-sm text-gray-500">Total Expenses</h2>
          <p className="text-xl font-semibold mt-2 text-red-600">
            ₹{totalExpense}
          </p>
        </div>

        {/* Savings */}
        <div className="bg-white p-5 rounded shadow hover:shadow-lg transition">
          <h2 className="text-sm text-gray-500">Savings</h2>
          <p className="text-xl font-semibold mt-2 text-green-600">
            ₹{savings}
          </p>
        </div>
      </div>

      {/* Suggestions */}
      <div className="bg-white p-5 rounded shadow mt-6">
        <h2 className="font-semibold mb-2">Suggestions</h2>
        <p>
          💡 You are spending most on <b>{highest}</b>.
        </p>
        <p className="mt-2">
          📉 Try reducing this category to improve savings.
        </p>
      </div>
    </div>
  );
}
