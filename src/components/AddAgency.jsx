// src/components/AddAgency.jsx
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AddAgency.css";
import { useAgency } from "../context/AgencyContext";

function AddAgency() {
  const navigate = useNavigate();
  const { addAgency } = useAgency();

  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [customType, setCustomType] = useState("");

  const agencyOptions = ["Catering", "Sanitary", "Transport", "Security", "Maintenance", "Other"];

  // toggle type selection
  const handleTypeToggle = (type) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }

    if (type !== "Other" && selectedTypes.includes("Other")) {
      setCustomType("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const finalTypes = selectedTypes.includes("Other")
      ? [...selectedTypes.filter((t) => t !== "Other"), customType]
      : selectedTypes;

    const agencyData = {
      agencyName: e.target.agencyName.value,
      contact: e.target.contact.value,
      email: e.target.email.value,
      types: finalTypes,
    };

    // Add agency to context
    addAgency(agencyData);

    // Redirect to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="add-agency-container">
      <div className="card shadow p-4 agency-card">
        <h2 className="text-center mb-4">Add New Agency</h2>
        <form onSubmit={handleSubmit}>
          {/* Agency Details */}
          <h5 className="mb-3 section-title">Agency Details</h5>

          <div className="mb-3">
            <label className="form-label">Agency Name</label>
            <input
              type="text"
              name="agencyName"
              className="form-control"
              placeholder="Enter agency name"
              required
            />
          </div>

          {/* Agency Type Dropdown */}
          <div className="mb-3">
            <label className="form-label">Agency Type</label>
            <div className="custom-dropdown">
              <div
                className="dropdown-header"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                {selectedTypes.filter((t) => t !== "Other").length > 0
                  ? selectedTypes.filter((t) => t !== "Other").join(", ")
                  : "Select agency type(s)"}
                <span className="arrow">{showDropdown ? "▲" : "▼"}</span>
              </div>

              {showDropdown && (
                <div className="dropdown-list">
                  {agencyOptions.map((type, idx) => (
                    <label key={idx} className="dropdown-item">
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type)}
                        onChange={() => handleTypeToggle(type)}
                      />
                      {type}
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Custom Type Input if Other */}
          {selectedTypes.includes("Other") && (
            <div className="mb-3">
              <label className="form-label">Custom Agency Type</label>
              <input
                type="text"
                className="form-control"
                value={customType}
                onChange={(e) => setCustomType(e.target.value)}
                placeholder="Enter custom agency type"
                required
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Contact Number</label>
            <input
              type="tel"
              name="contact"
              className="form-control"
              placeholder="Enter contact number"
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email address"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="text-center mt-4">
            <button type="submit" className="btn btn-primary px-4">
              Save Agency
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddAgency;
