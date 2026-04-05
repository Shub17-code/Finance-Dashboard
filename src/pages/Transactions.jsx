import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function Transactions() {
  const { transactions, role, setRole, addTransaction, deleteTransaction } =
    useContext(AppContext);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // 🔥 NEW FORM STATES
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("expense");
  const [date, setDate] = useState("");

  const filtered = transactions
    .filter((tx) => tx.category.toLowerCase().includes(search.toLowerCase()))
    .filter((tx) => (filter === "all" ? true : tx.type === filter));

  // 🔥 ADD FUNCTION USING USER INPUT
  const handleAdd = () => {
    if (!amount || !category || !date) return;

    addTransaction({
      amount: Number(amount),
      category,
      type,
      date,
    });

    // clear inputs
    setAmount("");
    setCategory("");
    setType("expense");
    setDate("");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Transactions</h1>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-6 items-center">
        <input
          placeholder="Search category..."
          className="border p-2 rounded"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          onChange={(e) => setRole(e.target.value)}
          className="border p-2 rounded"
        >
          <option>Viewer</option>
          <option>Admin</option>
        </select>
      </div>

      {/* 🔥 ADD TRANSACTION FORM (ADMIN ONLY) */}
      {role === "Admin" && (
        <div className="bg-white p-4 rounded shadow mb-6 flex flex-wrap gap-4">
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border p-2 rounded"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Add
          </button>
        </div>
      )}

      {/* Table Header */}
      <div className="grid grid-cols-5 bg-gray-200 p-3 rounded font-semibold">
        <span>Date</span>
        <span>Category</span>
        <span>Type</span>
        <span className="text-right">Amount</span>
        <span className="text-center">Action</span>
      </div>

      {/* Data */}
      <div className="bg-white shadow rounded mt-2">
        {filtered.length === 0 ? (
          <p className="p-6 text-center text-gray-500">
            No transactions found 🚫
          </p>
        ) : (
          filtered.map((tx) => (
            <div
              key={tx.id}
              className="grid grid-cols-5 p-3 border-b hover:bg-gray-50 transition items-center"
            >
              <span>{tx.date}</span>
              <span>{tx.category}</span>

              <span
                className={`text-sm px-2 py-1 rounded ${
                  tx.type === "income"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {tx.type}
              </span>

              <span
                className={`text-right font-semibold ${
                  tx.type === "income" ? "text-green-600" : "text-red-600"
                }`}
              >
                ₹{tx.amount}
              </span>

              <div className="text-center">
                {role === "Admin" ? (
                  <button
                    onClick={() => deleteTransaction(tx.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                ) : (
                  <span className="text-gray-300">—</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
