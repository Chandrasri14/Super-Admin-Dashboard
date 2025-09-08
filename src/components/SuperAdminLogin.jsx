import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./AdminLogin.module.css"; 

const SuperAdminLogin = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Hardcoded credentials
  const HARD_CODED_USER = "superadmin";
  const HARD_CODED_PASS = "admin123";

  const handleLogin = (e) => {
    e.preventDefault();

    // Frontend-only check
    if (userName === HARD_CODED_USER && password === HARD_CODED_PASS) {
      sessionStorage.setItem("superAdminLoggedIn", "true"); 
      navigate("/dashboard", { replace: true });
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className={styles.adminLoginWrapper}>
      <button
        className={styles.homeButton}
        onClick={() => navigate("/")}
      >
        Home
      </button>
      <div className={styles.adminLoginCard}>
        <h3 className={styles.adminLoginTitle}>Super Admin Login</h3>

        <form onSubmit={handleLogin}>
          <div className={styles.formGroup}>
            <label htmlFor="userName">Username or Email</label>
            <input
              type="text"
              id="userName"
              placeholder="Enter username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className={styles.inputField}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.inputField}
              required
            />
          </div>

          {error && <p className={styles.errorMsg}>{error}</p>}

          <button type="submit" className={styles.loginBtn}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default SuperAdminLogin;
