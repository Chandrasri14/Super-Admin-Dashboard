// src/components/Dashboard.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css";
import { sampleEmployees } from "../data";
import { useAgency } from "../context/AgencyContext";

const Dashboard = () => {
  const [selectedType, setSelectedType] = useState("");
  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [agenciesToDelete, setAgenciesToDelete] = useState([]);

  const { agencies, deleteAgencies } = useAgency();
  const navigate = useNavigate();

  // all unique agency types
  const allTypes = [...new Set(agencies.map((a) => a.agencyType))];

  // total employees across all agencies (still using static sampleEmployees)
  const totalEmployees = sampleEmployees.length;
  const totalAgencies = agencies.length;

  // today's status
  const today = new Date().toISOString().slice(0, 10);
  const todayStatus = sampleEmployees.reduce(
    (acc, emp) => {
      const todayRecord = emp.attendance.find((a) => a.date === today);
      if (todayRecord?.status === "Present") acc.present++;
      else acc.absent++;
      return acc;
    },
    { present: 0, absent: 0 }
  );

  // filter by type
  const filteredAgencies = selectedType
    ? agencies.filter((agency) => agency.agencyType === selectedType)
    : agencies;

  // agencies with absentees
  const alertAgencies = filteredAgencies.filter((agency) => {
    const agencyEmployees = sampleEmployees.filter((e) => e.agencyId === agency.id);
    return agencyEmployees.some((emp) => {
      const todayRecord = emp.attendance.find((a) => a.date === today);
      return todayRecord?.status === "Absent";
    });
  });

  const handleAgencyClick = (agencyId) => {
    if (isDeleteMode) {
      setAgenciesToDelete((prev) =>
        prev.includes(agencyId) ? prev.filter((id) => id !== agencyId) : [...prev, agencyId]
      );
    } else {
      navigate(`/agency/${agencyId}`);
    }
  };

  const toggleDeleteMode = () => {
    setIsDeleteMode(!isDeleteMode);
    if (isDeleteMode) {
      setAgenciesToDelete([]);
    }
  };

  const handleActualDeletion = () => {
    deleteAgencies(agenciesToDelete);
    setAgenciesToDelete([]);
    setIsDeleteMode(false);
  };

  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <div className={styles.headerRow}>
        <h2>Dashboard</h2>
        <div className={styles.headerButtons}>
          <button onClick={() => navigate("/admin-login/card/add-agency")}>Add Agency</button>
          <button onClick={toggleDeleteMode}>
            {isDeleteMode ? "Cancel Delete" : "Delete Agency"}
          </button>
        </div>
      </div>

      {/* Top Summary */}
      <div className={styles.topCards}>
        <div className={styles.topCard}>
          <span>Total Employees</span>
          <strong>{totalEmployees}</strong>
        </div>
        <div className={styles.topCard}>
          <span>Total Agencies</span>
          <strong>{totalAgencies}</strong>
        </div>
        <div className={styles.topCard}>
          <span>Present</span>
          <strong>{todayStatus.present}</strong>
        </div>
        <div className={styles.topCard}>
          <span>Absent</span>
          <strong>{todayStatus.absent}</strong>
        </div>
      </div>

      {/* Filter */}
      <h3>Agencies</h3>
      <div className={styles.filterSection}>
        <label>Select Service Type:</label>
        <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
          <option value="">All</option>
          {allTypes.map((type, idx) => (
            <option key={idx} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Main */}
      <div className={styles.bottomSection}>
        {/* Agencies */}
        <div className={styles.leftColumn}>
          {filteredAgencies.map((agency) => (
            <div
              key={agency.id}
              className={`${styles.agencyCard} ${
                isDeleteMode && agenciesToDelete.includes(agency.id) ? styles.cardSelected : ""
              }`}
              onClick={() => handleAgencyClick(agency.id)}
            >
              <strong>{agency.agencyName}</strong>
              <span>Type: {agency.agencyType}</span>
            </div>
          ))}

          {isDeleteMode && (
            <button
              className={styles.confirmDeleteButton}
              onClick={handleActualDeletion}
              disabled={agenciesToDelete.length === 0}
            >
              Confirm Deletion ({agenciesToDelete.length})
            </button>
          )}
        </div>

        {/* Alerts */}
        <div className={styles.alertBox}>
          <strong>Alerts</strong>
          <ul>
            {alertAgencies.length > 0 ? (
              alertAgencies.map((agency) => (
                <li key={agency.id}>{agency.agencyName} has absentees today</li>
              ))
            ) : (
              <li>No absentees today</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
