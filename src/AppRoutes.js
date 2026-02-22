import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Services from "./pages/Services/Services";
import Attendance from "./pages/Attendance/Attendance";

import MarkPresent from "./components/MarkPresent";
import Login from "./components/Login"; // ✅ FIXED

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/mark" element={<MarkPresent />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default AppRoutes;
