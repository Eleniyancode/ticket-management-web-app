import { Routes, Route, Link } from "react-router-dom";
import AuthenticationPage from "./pages/AuthenticationPage";
import DashboardPage from "./pages/DashboardPage";
import LandingPage from "./pages/LandingPage";
import TicketManagementPage from "./pages/TicketManagementPage";
import GetStarted from "./pagesComponents/authenticationPage/GetStarted";
import { useState, useEffect } from "react";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/authentication"
        element={<AuthenticationPage user={user} setUser={setUser} />}
      />
      <Route
        path="/dashboard"
        element={<DashboardPage user={user} setUser={setUser} />}
      />
      <Route
        path="/ticket"
        element={<TicketManagementPage user={user} setUser={setUser} />}
      />
      <Route path="/getStarted" element={<GetStarted />} />
    </Routes>
  );
}
