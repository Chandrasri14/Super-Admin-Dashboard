import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import SuperAdminLogin from "./components/SuperAdminLogin";
import AgencyList from "./components/AgencyList";
import Detail from "./components/Detail";
import Dashboard from "./components/Dashboard";
import AddAgency from "./components/AddAgency";
import { AgencyProvider } from "./context/AgencyContext"; // ⬅️ import context provider

function App() {
  return (
    <AgencyProvider>  {/* ⬅️ wrap everything inside provider */}
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/superadmin-login" element={<SuperAdminLogin />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/agency/:agencyId" element={<AgencyList />} />
          <Route path="/detail/:id" element={<Detail />} />

          {/* New route for AddAgency */}
          <Route path="/admin-login/card/add-agency" element={<AddAgency />} />
        </Routes>
      </Router>
    </AgencyProvider>
  );
}

export default App;
