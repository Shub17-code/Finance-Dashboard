import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
} from "recharts";

export default function Dashboard() {
  const { transactions } = useContext(AppContext);

  if (transactions.length === 0) {
    return <p className="text-center text-gray-500">No data available</p>;
  }

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const categoryData = Object.values(
    transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, curr) => {
        acc[curr.category] = acc[curr.category] || {
          name: curr.category,
          value: 0,
        };
        acc[curr.category].value += curr.amount;
        return acc;
      }, {}),
  );

  const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b"];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <button
          onClick={() => {
            localStorage.removeItem("isLoggedIn");
            window.location.href = "/login";
          }}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
          Income: ₹{income}
        </div>
        <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
          Expense: ₹{expense}
        </div>
        <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
          Balance: ₹{income - expense}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mt-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="mb-2 font-semibold">Spending Breakdown</h2>
          <PieChart width={300} height={250}>
            <Pie data={categoryData} dataKey="value" outerRadius={80}>
              {categoryData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="mb-2 font-semibold">Transaction Trend</h2>
          <LineChart width={300} height={250} data={transactions}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" stroke="#3b82f6" />
          </LineChart>
        </div>
      </div>
    </div>
  );
}
