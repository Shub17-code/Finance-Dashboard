import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function RoleSwitcher() {
  const { role, setRole } = useContext(AppContext);

  return (
    <div>
      <p className="text-sm text-gray-500">Role</p>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border p-2 rounded w-full mt-1"
      >
        <option>Viewer</option>
        <option>Admin</option>
      </select>
    </div>
  );
}
