
import React from "react";
// import { useNavigate } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";

import {
  FaThLarge,
  FaExchangeAlt,
  FaLightbulb,
  FaUserShield,
  FaUser
} from "react-icons/fa";



const Sidebar =( { role, setRole} ) => {
   
    const navigate = useNavigate();
    const location = useLocation();

 return (
      <div className="sidebar">
    {/* //   <h2 className="logo">FinanceHub</h2> */}

{/* //     <div className="logo">
//   <div className="logo-circle">F</div>
//   <span>FinanceHub</span> */}


    <div className="logo">
  <div className="logo-top">
    <span className="logo-circle">F</span>
    <span className="logo-text">FinanceHub</span>
  </div>
  <div className="logo-underline">

</div>




      <ul>
        <li
          onClick={() => navigate("/")}
          className={location.pathname === "/" ? "active" : ""}
        >
          <FaThLarge /> <span>Dashboard</span>
        </li>

        <li
          onClick={() => navigate("/transactions")}
          className={location.pathname === "/transactions" ? "active" : ""}
        >
          <FaExchangeAlt /> <span>Transactions</span>
        </li>

        <li
          onClick={() => navigate("/insights")}
          className={location.pathname === "/insights" ? "active" : ""}
        >
          <FaLightbulb /> <span>Insights</span>
        </li>
      </ul>



<div className="bottom">
  <button
    className={`admin ${role === "admin" ? "active-role" : ""}`}
    onClick={() => setRole("admin")}
  >
    <FaUserShield /> <span>Admin</span>
  </button>

  <button
    className={`viewer ${role === "viewer" ? "active-role" : ""}`}
    onClick={() => setRole("viewer")}
  >
    <FaUser /> <span>Viewer</span>
  </button>
</div>

</div>
   </div>
  );
};

export default Sidebar;