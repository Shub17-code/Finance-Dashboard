import { createContext, useState } from "react";

export const AppContext = createContext();

const initialData = [
  {
    id: 1,
    date: "2026-04-01",
    amount: 5000,
    category: "Salary",
    type: "income",
  },
  { id: 2, date: "2026-04-02", amount: 800, category: "Food", type: "expense" },
  {
    id: 3,
    date: "2026-04-03",
    amount: 1200,
    category: "Shopping",
    type: "expense",
  },
  {
    id: 4,
    date: "2026-04-04",
    amount: 2000,
    category: "Freelance",
    type: "income",
  },
];

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(initialData);
  const [role, setRole] = useState("Viewer");

  const addTransaction = (newTx) => {
    setTransactions([...transactions, { ...newTx, id: Date.now() }]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{ transactions, role, setRole, addTransaction, deleteTransaction }}
    >
      {children}
    </AppContext.Provider>
  );
};
