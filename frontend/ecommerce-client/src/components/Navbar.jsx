import { useContext } from "react";

import { Link } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { token, role, logout } =
    useContext(AuthContext);

  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">
        DevOps Store
      </h1>

      <div className="flex gap-6 items-center">
        <Link to="/">Home</Link>

        {!token ? (
          <>
            <Link to="/login">Login</Link>

            <Link to="/register">
              Register
            </Link>
          </>
        ) : (
          <>
            {role === "Admin" && (
              <Link to="/admin">
                Admin
              </Link>
            )}

            <button
              onClick={logout}
              className="bg-red-500 px-4 py-2 rounded"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}