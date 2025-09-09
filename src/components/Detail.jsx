// Detail.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { sampleEmployees } from "../data";
import styles from "./Detail.module.css";

// Format time helper
const formatTime = (timeStr) => {
  if (!timeStr || timeStr === "--") return "--";
  const date = new Date(`1970-01-01T${timeStr}`);
  return isNaN(date.getTime())
    ? "--"
    : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  const [dateFilter, setDateFilter] = useState("");
  const [monthFilter, setMonthFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  useEffect(() => {
    const employeeData = sampleEmployees.find(
      (emp) => emp.id.toString() === id
    );

    if (employeeData) {
      setEmployee(employeeData);

      // ✅ Add dummy records for pagination test
      const extended = [];
      for (let i = 0; i < 25; i++) {
        extended.push({
          date: `2025-09-${(i + 1).toString().padStart(2, "0")}`,
          status: i % 5 === 0 ? "Absent" : "Present",
          timeIn: "09:00:00",
          timeOut: "17:00:00",
          workHours: 8,
          fn: "Present",
          an: "Present",
        });
      }
      setAttendance([...employeeData.attendance, ...extended]);
    } else {
      setEmployee(null);
      setAttendance([]);
    }

    setLoading(false);
  }, [id]);

  // Filtering
  let filteredRecords = attendance;
  if (dateFilter)
    filteredRecords = filteredRecords.filter((r) => r.date === dateFilter);
  if (monthFilter !== "All")
    filteredRecords = filteredRecords.filter(
      (r) => new Date(r.date).getMonth() + 1 === parseInt(monthFilter, 10)
    );
  if (yearFilter !== "All")
    filteredRecords = filteredRecords.filter(
      (r) => new Date(r.date).getFullYear() === parseInt(yearFilter, 10)
    );

  const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);
  const currentRecords = filteredRecords.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  const clearFilters = () => {
    setDateFilter("");
    setMonthFilter("All");
    setYearFilter("All");
    setCurrentPage(1);
  };

  if (loading) return <div>Loading...</div>;
  if (!employee) return <div>No employee found</div>;

  return (
    <div className={styles["fullscreen-container"]}>
      {/* Top Bar */}
      <div className={styles["top-bar"]}>
        <button className={styles["back-btn"]} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h2 className={styles["page-title"]}>Employee: {employee.name}</h2>
      </div>

      <div className={styles["content-wrapper"]}>
        {/* Left Panel */}
        <div className={styles["left-panel"]}>
          <div className={styles["employee-card"]}>
            <h3>Employee Info</h3>
            <p><strong>ID:</strong> {employee.id}</p>
            <p><strong>Name:</strong> {employee.name}</p>
            <p><strong>Gender:</strong> {employee.gender}</p>
            <p><strong>Phone:</strong> {employee.phone}</p>
            <p><strong>Address:</strong> {employee.address}</p>
            <p><strong>Role:</strong> {employee.role}</p>
            <p><strong>Salary:</strong> ₹{employee.salary}</p>
            <p><strong>Agency ID:</strong> {employee.agencyId}</p>
          </div>
        </div>

        {/* Right Panel */}
        <div className={styles["right-panel"]}>
          <h3>Attendance Records</h3>

          {/* Filters */}
          <div className={styles["filter-row"]}>
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
            <select
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
            >
              <option value="All">All Months</option>
              {[
                "January","February","March","April","May","June",
                "July","August","September","October","November","December"
              ].map((m, i) => (
                <option key={i + 1} value={i + 1}>{m}</option>
              ))}
            </select>
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
            >
              <option value="All">All Years</option>
              {[...new Set(attendance.map((r) => new Date(r.date).getFullYear()))]
                .map((yr) => (
                  <option key={yr} value={yr}>{yr}</option>
                ))}
            </select>
            <button className={styles["clear-btn"]} onClick={clearFilters}>
              Clear
            </button>
          </div>

          {/* Attendance Table */}
          <div className={styles["table-wrapper"]}>
            <table className={styles["custom-table"]}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Time In</th>
                  <th>Time Out</th>
                  <th>Work Hours</th>
                  <th>FN</th>
                  <th>AN</th>
                </tr>
              </thead>
              <tbody>
                {currentRecords.length === 0 ? (
                  <tr><td colSpan="7">No records found</td></tr>
                ) : (
                  currentRecords.map((rec, idx) => (
                    <tr
                      key={idx}
                      className={rec.status === "Absent" ? styles["absent-row"] : ""}
                    >
                      <td>{rec.date}</td>
                      <td>{rec.status}</td>
                      <td>{formatTime(rec.timeIn)}</td>
                      <td>{formatTime(rec.timeOut)}</td>
                      <td>{rec.workHours}</td>
                      <td>{rec.fn}</td>
                      <td>{rec.an}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className={styles["pagination-controls"]}>
              <button
                className={styles["page-btn"]}
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Prev
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  className={`${styles["page-btn"]} ${
                    currentPage === i + 1 ? styles["active"] : ""
                  }`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}

              <button
                className={styles["page-btn"]}
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Detail;
