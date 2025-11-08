import React from "react";
import Headers from "../UI/Headers";
import Footer from "../UI/Footer"; // ✅ fixed import name
import { Outlet } from "react-router-dom";
import "../../App.css";

const AppLayout = () => {
  return (
    <div>
      <Headers />
      <Outlet />
      <Footer />
    </div>
  );
};

export default AppLayout;
