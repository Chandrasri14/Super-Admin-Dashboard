// src/context/AgencyContext.js
import React, { createContext, useState, useContext } from "react";
import { sampleAgencies } from "../data";

const AgencyContext = createContext();

export const AgencyProvider = ({ children }) => {
  const [agencies, setAgencies] = useState(sampleAgencies);

  // Add agency
  const addAgency = (agency) => {
    setAgencies((prev) => [
      ...prev,
      {
        id: Date.now(), // unique id
        agencyName: agency.agencyName,
        agencyType: agency.types.join(", "),
        contact: agency.contact,
        email: agency.email,
        employees: [], // ✅ starts empty for new agency
      },
    ]);
  };

  // Delete agencies
  const deleteAgencies = (ids) => {
    setAgencies((prev) => prev.filter((a) => !ids.includes(a.id)));
  };

  return (
    <AgencyContext.Provider value={{ agencies, addAgency, deleteAgencies }}>
      {children}
    </AgencyContext.Provider>
  );
};

export const useAgency = () => useContext(AgencyContext);
