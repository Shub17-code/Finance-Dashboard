import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";
import { AppProvider } from "./context/AppContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RoleSwitcher from "./components/RoleSwitcher";

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  // 🔥 Protected Layout
  const Layout = () => (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-5">
        <h1 className="text-xl font-bold mb-4">💰 Finance</h1>

        <RoleSwitcher />

        <nav className="flex flex-col gap-4 mt-6">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/transactions">Transactions</Link>
          <Link to="/insights">Insights</Link>
        </nav>
      </div>

      {/* Main */}
      <div className="flex-1 p-6">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </div>
  );
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Protected Routes */}
          <Route
            path="/*"
            element={isLoggedIn ? <Layout /> : <Navigate to="/login" />}
          />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
