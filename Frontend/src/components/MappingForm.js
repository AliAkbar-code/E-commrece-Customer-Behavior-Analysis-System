import React, { useState } from "react";
import API from "../api/api"; // make sure path is correct

// Simple CSS styles
const styles = {
  container: {
    maxWidth: "600px",
    margin: "20px auto",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  title: {
    color: "#333",
    borderBottom: "2px solid #4CAF50",
    paddingBottom: "10px",
    marginBottom: "20px",
  },
  formGroup: {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontWeight: "bold",
    marginBottom: "5px",
    color: "#555",
    fontSize: "14px",
  },
  select: {
    padding: "8px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "14px",
    backgroundColor: "white",
    cursor: "pointer",
  },
  button: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    cursor: "pointer",
    width: "100%",
    marginTop: "10px",
    transition: "background-color 0.3s",
  },
  buttonHover: {
    backgroundColor: "#45a049",
  },
};

const MappingForm = ({ data, onMappingComplete }) => {
  const { dataset_id, missing_columns, available_columns } = data;
  const [mapping, setMapping] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hover, setHover] = useState(false);

  const handleChange = (mandatory, selected) => {
    setMapping({ ...mapping, [mandatory]: selected });
  };

  const submitMapping = async () => {
    // Validate that all missing columns are mapped
    const unmappedColumns = missing_columns.filter(col => !mapping[col]);
    if (unmappedColumns.length > 0) {
      alert(`Please map all columns: ${unmappedColumns.join(", ")}`);
      return;
    }

    setIsSubmitting(true);
    try {
      await API.post(`/mapping/?dataset_id=${dataset_id}`, mapping);
      alert("✅ Mapping successful! Dataset ready for analysis.");
      if (onMappingComplete) onMappingComplete();
    } catch (err) {
      console.error(err);
      alert("❌ Mapping failed. Please check the console for details.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Map Mandatory Columns</h3>
      
      {missing_columns.map((col) => (
        <div key={col} style={styles.formGroup}>
          <label style={styles.label}>
            {col.replace(/_/g, " ").toUpperCase()}
          </label>
          <select 
            style={styles.select}
            onChange={(e) => handleChange(col, e.target.value)}
            value={mapping[col] || ""}
          >
            <option value="">-- Select a column --</option>
            {available_columns.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      ))}
      
      <button 
        onClick={submitMapping}
        style={{
          ...styles.button,
          ...(hover ? styles.buttonHover : {}),
          opacity: isSubmitting ? 0.7 : 1,
          cursor: isSubmitting ? "not-allowed" : "pointer",
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Processing..." : "Confirm Mapping"}
      </button>
    </div>
  );
};

export default MappingForm;