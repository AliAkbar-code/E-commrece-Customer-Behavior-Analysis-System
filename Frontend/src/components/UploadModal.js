import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import MappingForm from "./MappingForm";

const UploadModal = ({ onClose, setDatasetId }) => {
  const [file, setFile] = useState(null);
  const [mappingData, setMappingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("No file chosen");

  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setFileName(selectedFile ? selectedFile.name : "No file chosen");
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file before uploading!");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await API.post("/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.status === "mapping_required") {
        setMappingData(res.data);
      } else if (res.data.status === "success") {
        if (res.data.dataset_id) {
          setDatasetId(res.data.dataset_id);
        }
        onClose();
        navigate("/dashboard");
      } else {
        alert("Unexpected response from server");
        console.log(res.data);
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed! Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  const handleMappingComplete = async () => {
    // after mapping, notify backend it's done
    if (mappingData?.dataset_id) {
      setDatasetId(mappingData.dataset_id);
    }
    onClose();
    navigate("/dashboard");
  };

  const handleClose = () => {
    onClose();
    navigate("/"); // Navigate to home page
  };

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      backdropFilter: "blur(8px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      animation: "fadeIn 0.3s ease-out"
    }}>
      <div style={{
        maxWidth: "550px",
        width: "90%",
        margin: "20px",
        padding: "40px",
        background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
        borderRadius: "24px",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        animation: "slideUp 0.4s ease-out",
        border: "1px solid rgba(255,255,255,0.2)"
      }}>
        {!mappingData ? (
          <>
            {/* Header with Icon */}
            <div style={{
              textAlign: "center",
              marginBottom: "35px"
            }}>
              <div style={{
                width: "80px",
                height: "80px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)"
              }}>
                <span style={{ fontSize: "40px" }}>📤</span>
              </div>
              <h2 style={{ 
                margin: 0,
                color: "#1a202c",
                fontSize: "28px",
                fontWeight: "700",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                Upload Dataset
              </h2>
              <p style={{
                color: "#718096",
                fontSize: "14px",
                marginTop: "8px"
              }}>
                Supported formats: CSV, Excel (XLSX)
              </p>
            </div>
            
            {/* File Input Section */}
            <div style={{ 
              marginBottom: "30px",
              background: "#ffffff",
              borderRadius: "16px",
              padding: "20px",
              border: "2px dashed #e2e8f0",
              transition: "border-color 0.3s ease",
              cursor: "pointer",
              ...(file && {
                borderColor: "#4caf50",
                background: "linear-gradient(145deg, #ffffff, #f0fff4)"
              })
            }}>
              <input
                type="file"
                accept=".csv, .xlsx"
                onChange={handleFileChange}
                style={{ display: "none" }}
                id="file-upload"
              />
              <label 
                htmlFor="file-upload"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  cursor: "pointer"
                }}
              >
                <div style={{
                  width: "48px",
                  height: "48px",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "15px"
                }}>
                  <span style={{ color: "white", fontSize: "24px" }}>📁</span>
                </div>
                <span style={{
                  color: "#4a5568",
                  fontSize: "16px",
                  fontWeight: "600",
                  marginBottom: "5px"
                }}>
                  {file ? "Change file" : "Choose a file"}
                </span>
                <span style={{
                  color: "#718096",
                  fontSize: "14px"
                }}>
                  {fileName}
                </span>
                {file && (
                  <div style={{
                    marginTop: "15px",
                    padding: "8px 15px",
                    background: "#e8f5e9",
                    borderRadius: "20px",
                    fontSize: "13px",
                    color: "#2e7d32",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px"
                  }}>
                    <span>✓</span> File selected successfully
                  </div>
                )}
              </label>
            </div>

            {/* Buttons */}
            <div style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center"
            }}>
              <button 
                onClick={handleUpload} 
                disabled={loading}
                style={{
                  flex: 1,
                  padding: "14px 20px",
                  background: loading 
                    ? "#cbd5e0" 
                    : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: loading ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: loading ? "none" : "0 10px 20px -5px rgba(102, 126, 234, 0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px"
                }}
              >
                {loading ? (
                  <>
                    <span style={{
                      width: "20px",
                      height: "20px",
                      border: "3px solid rgba(255,255,255,0.3)",
                      borderTop: "3px solid white",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite"
                    }} />
                    Uploading...
                  </>
                ) : (
                  <>
                    <span>🚀</span>
                    Upload
                  </>
                )}
              </button>
              <button 
                onClick={handleClose}
                disabled={loading}
                style={{
                  padding: "14px 30px",
                  background: "white",
                  color: "#4a5568",
                  border: "2px solid #e2e8f0",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: loading ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "5px",
                  ':hover': {
                    background: '#f7fafc',
                    borderColor: '#cbd5e0'
                  }
                }}
              >
                ✕ Close
              </button>
            </div>

            {/* Footer Note */}
            <p style={{
              textAlign: "center",
              color: "#a0aec0",
              fontSize: "12px",
              marginTop: "20px"
            }}>
              Your data is processed securely and never stored permanently
            </p>
          </>
        ) : (
          <MappingForm
            data={mappingData}
            onMappingComplete={handleMappingComplete}
          />
        )}
      </div>

      {/* Keyframe Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default UploadModal;