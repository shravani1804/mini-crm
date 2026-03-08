import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Layout({ children }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (

    <div className="flex">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white min-h-screen p-6">

        <h2 className="text-2xl font-bold mb-8">
          Mini CRM
        </h2>

        <ul className="space-y-4">

          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? "text-blue-400 font-semibold" : "hover:text-blue-400"
              }
            >
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/leads"
              className={({ isActive }) =>
                isActive ? "text-blue-400 font-semibold" : "hover:text-blue-400"
              }
            >
              Leads
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/analytics"
              className={({ isActive }) =>
                isActive ? "text-blue-400 font-semibold" : "hover:text-blue-400"
              }
            >
              Analytics
            </NavLink>
          </li>

          <li
            onClick={handleLogout}
            className="cursor-pointer text-red-400 hover:text-red-300"
          >
            Logout
          </li>

        </ul>

      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 p-10">
        {children}
      </div>

    </div>

  );
}

export default Layout;