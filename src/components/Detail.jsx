import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./Detail.module.css";
import { sampleEmployees } from "../data";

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
    const employeeData = sampleEmployees.find((emp) => emp.id.toString() === id);

    if (employeeData) {
      setEmployee(employeeData);
      setAttendance(employeeData.attendance);
    } else {
      setEmployee(null);
      setAttendance([]);
    }

    setLoading(false);
  }, [id]);

  // Filtering
  let filteredRecords = attendance;
  if (dateFilter) filteredRecords = filteredRecords.filter((r) => r.date === dateFilter);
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
    <div className={styles.detailContainer}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className={styles.content}>
        {/* Employee Info */}
        <div className={styles.leftPanel}>
          <h3>Employee Info</h3>
          <div className={styles.employeeInfo}>
            <p><strong>Employee ID:</strong> {employee.id}</p>
            <p><strong>Name:</strong> {employee.name}</p>
            <p><strong>Gender:</strong> {employee.gender}</p>
            <p><strong>Phone:</strong> {employee.phone}</p>
            <p><strong>Address:</strong> {employee.address}</p>
            <p><strong>Role:</strong> {employee.role}</p>
            <p><strong>Salary:</strong> ₹{employee.salary}</p>
            <p><strong>Agency ID:</strong> {employee.agencyId}</p>
          </div>
        </div>

        {/* Attendance Records */}
        <div className={styles.rightPanel}>
          <h3>Attendance Records</h3>

          {/* Filters */}
          <div className={styles.headerRow}>
            <div className={styles.filterBox}>
              <label>Date:</label>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                style={{ caretColor: "auto" }}
              />
            </div>

            <div className={styles.filterBox}>
              <label>Month:</label>
              <select
                value={monthFilter}
                onChange={(e) => setMonthFilter(e.target.value)}
              >
                <option value="All">All</option>
                {[
                  "January","February","March","April","May","June",
                  "July","August","September","October","November","December"
                ].map((m,i) => (
                  <option key={i+1} value={i+1}>{m}</option>
                ))}
              </select>
            </div>

            <div className={styles.filterBox}>
              <label>Year:</label>
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
              >
                <option value="All">All</option>
                {[...new Set(attendance.map((r) => new Date(r.date).getFullYear()))].map(
                  (yr) => <option key={yr} value={yr}>{yr}</option>
                )}
              </select>
            </div>

            <button onClick={clearFilters} className={styles.clearBtn}>Clear</button>
          </div>

          {/* Table */}
          {currentRecords.length === 0 ? (
            <p>No records found.</p>
          ) : (
            <>
              <table className={styles.attendanceTable}>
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
                  {currentRecords.map((rec, idx) => (
                    <tr key={idx} className={rec.status === "Absent" ? styles.absentRow : ""}>
                      <td>{rec.date}</td>
                      <td>{rec.status}</td>
                      <td>{formatTime(rec.timeIn)}</td>
                      <td>{formatTime(rec.timeOut)}</td>
                      <td>{rec.workHours}</td>
                      <td>{rec.fn}</td>
                      <td>{rec.an}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {totalPages > 1 && (
                <div className={styles.pagination}>
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Prev
                  </button>
                  <span>Page {currentPage} of {totalPages}</span>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Detail;
