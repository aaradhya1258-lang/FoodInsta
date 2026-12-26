import React from "react";
import { NavLink } from "react-router-dom";

import "../styles/bottom-nav.css";

const BottomNav = () => {
  return (
    <nav className="bottom-nav">

      {/* HOME */}

      <NavLink
        to="/"
        className={({ isActive }) =>
          `bottom-nav-link ${isActive ? "active" : ""}`
        }
      >
        <svg
          className="bottom-nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V21h14V9.5" />
        </svg>

        <span>Home</span>
      </NavLink>


      {/* SAVE */}

      <NavLink
        to="/save"
        className={({ isActive }) =>
          `bottom-nav-link ${isActive ? "active" : ""}`
        }
      >
        <svg
          className="bottom-nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 3h12v18l-6-4-6 4V3z" />
        </svg>

        <span>Save</span>
      </NavLink>

    </nav>
  );
};

export default BottomNav;