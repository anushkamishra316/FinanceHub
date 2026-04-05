import React from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="container">

      <Sidebar />

      <div className="main">
        <Header />

        <Outlet />
      </div>

    </div>
  );
};

export default Layout;