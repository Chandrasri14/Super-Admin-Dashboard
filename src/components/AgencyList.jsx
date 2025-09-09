import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { sampleAgencies, sampleEmployees } from "../data";
import "./AgencyList.css";

const AgencyList = () => {
  const navigate = useNavigate();
  const { agencyId } = useParams();
  const [agency, setAgency] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const searchRef = useRef(null);

  useEffect(() => {
    const selectedAgency =
      sampleAgencies.find((a) => a.id.toString() === agencyId) ||
      sampleAgencies[0];
    setAgency(selectedAgency);

    const agencyEmployees = sampleEmployees.filter(
      (emp) => emp.agencyId === selectedAgency.id
    );
    setEmployees(agencyEmployees);
  }, [agencyId]);

  const handleDelete = (id, e) => {
    e.stopPropagation();
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  const handleRowClick = (emp) => {
    navigate(`/detail/${emp.id}`, { state: { employee: emp } });
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (emp.id && emp.id.toString().includes(searchTerm))
  );

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentEmployees = filteredEmployees.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  return (
    <div className="fullscreen-container">
      {/* Top Bar */}
      <div className="top-bar">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h2 className="page-title">
          Employees of {agency ? agency.agencyName : "Agency"}
        </h2>
      </div>

      {/* Split Layout */}
      <div className="content-wrapper">
        {/* Left Sidebar - Agency Details */}
        <aside className="left-panel">
          <div className="agency-details-card">
            <h3>{agency?.agencyName}</h3>
            <p>
              <strong>Agency Type:</strong> {agency?.agencyType}
            </p>
            <p>
              <strong>Contact Person:</strong> {agency?.contactPersonName}
            </p>
            <p>
              <strong>Phone:</strong> {agency?.phoneNumber}
            </p>
            <p>
              <strong>Email:</strong> {agency?.email}
            </p>
          </div>
        </aside>

        {/* Right Content - Employees Table */}
        <main className="right-panel">
          <input
            type="text"
            ref={searchRef}
            className="search-box"
            placeholder="Search by ID or Name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="table-wrapper no-scrollbar">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    onClick={() => handleRowClick(emp)}
                    style={{ cursor: "pointer" }}
                  >
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.role}</td>
                    <td>{emp.phone}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={(e) => handleDelete(emp.id, e)}
                      >
                        🗑
                      </button>
                    </td>
                  </tr>
                ))}
                {currentEmployees.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center", padding: 20 }}>
                      No employees found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination-controls">
            <button
              className="page-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Prev
            </button>
            <span>
              Page {currentPage} of {totalPages || 1}
            </span>
            <button
              className="page-btn"
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AgencyList;
