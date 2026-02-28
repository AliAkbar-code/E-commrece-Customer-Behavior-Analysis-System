// src/pages/MLAnalysis.jsx
import React, { useEffect, useState } from "react";
import API from "../api/api";
import CustomerSegmentation from "../components/ml/CustomerSegmentation";
import ChurnModel from "../components/ml/ChurnModel";
import ProductDemand from "../components/ml/ProductDemand";
import CLVResult from "../components/ml/CLVResult";

const MLAnalysis = ({ datasetId }) => {
  const [segmentation, setSegmentation] = useState([]);
  const [churnData, setChurnData] = useState({});
  const [productData, setProductData] = useState([]);
  const [clvData, setClvData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!datasetId) return;

    const runML = async () => {
      setLoading(true);
      try {
        // Customer Segmentation
        const segRes = await API.get(`/ml/customer-segmentation`, {
          params: { dataset_id: datasetId },
        });
        setSegmentation(segRes.data || []);

        // Churn Prediction
        const churnRes = await API.get(`/ml/train-churn`, {
          params: { dataset_id: datasetId },
        });
        setChurnData(churnRes.data || {});

        // Product Demand
        const prodRes = await API.get(`/ml/train-product-demand`, {
          params: { dataset_id: datasetId },
        });
        setProductData(prodRes.data || []);

        // CLV Prediction
        const clvRes = await API.get(`/ml/train-clv`, {
          params: { dataset_id: datasetId },
        });
        setClvData(clvRes.data || []);
      } catch (err) {
        console.error("ML error:", err);
        setSegmentation([]);
        setChurnData({});
        setProductData([]);
        setClvData([]);
      } finally {
        setLoading(false);
      }
    };

    runML();
  }, [datasetId]);

  if (!datasetId) {
    return (
      <div style={{
        padding: "40px",
        textAlign: "center",
        background: "linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)",
        borderRadius: "20px",
        margin: "20px",
        border: "2px dashed #667eea",
      }}>
        <div style={{ fontSize: "48px", marginBottom: "20px" }}>📤</div>
        <h3 style={{ 
          color: "#2d3748", 
          fontSize: "24px", 
          fontWeight: "600",
          marginBottom: "10px"
        }}>
          Upload Dataset First
        </h3>
        <p style={{ color: "#718096", fontSize: "16px" }}>
          Please upload a dataset to start ML analysis
        </p>
      </div>
    );
  }
  
  if (loading) {
    return (
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "600px",
        padding: "40px",
        background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
        borderRadius: "24px",
        margin: "20px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.08)"
      }}>
        {/* Animated ML Container */}
        <div style={{
          position: "relative",
          width: "200px",
          height: "200px",
          marginBottom: "40px"
        }}>
          {/* Outer rotating ring */}
          <div style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            border: "4px solid transparent",
            borderTop: "4px solid #667eea",
            borderBottom: "4px solid #764ba2",
            borderRadius: "50%",
            animation: "spin 3s linear infinite"
          }} />
          
          {/* Middle rotating ring */}
          <div style={{
            position: "absolute",
            width: "80%",
            height: "80%",
            top: "10%",
            left: "10%",
            border: "4px solid transparent",
            borderLeft: "4px solid #43e97b",
            borderRight: "4px solid #38f9d7",
            borderRadius: "50%",
            animation: "spin 2s linear infinite reverse"
          }} />
          
          {/* Inner rotating ring */}
          <div style={{
            position: "absolute",
            width: "60%",
            height: "60%",
            top: "20%",
            left: "20%",
            border: "4px solid transparent",
            borderTop: "4px solid #fa709a",
            borderBottom: "4px solid #fee140",
            borderRadius: "50%",
            animation: "spin 1.5s linear infinite"
          }} />
          
          {/* Center AI Icon */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: "48px",
            background: "white",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)",
            animation: "pulse 2s ease-in-out infinite"
          }}>
            🧠
          </div>
        </div>

        {/* Loading Title */}
        <h2 style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "30px",
          fontSize: "32px",
          fontWeight: "700",
        }}>
          Training ML Models
        </h2>

        {/* Model Training Progress Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
          marginTop: "20px",
          marginBottom: "40px",
          maxWidth: "800px",
          width: "100%"
        }}>
          {[
            { name: "Segmentation", icon: "📊", color: "#667eea", progress: 85 },
            { name: "Churn", icon: "📈", color: "#764ba2", progress: 70 },
            { name: "Demand", icon: "📦", color: "#43e97b", progress: 60 },
            { name: "CLV", icon: "💰", color: "#fa709a", progress: 45 }
          ].map((model, index) => (
            <div key={model.name} style={{
              background: "white",
              borderRadius: "16px",
              padding: "20px 15px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              animation: `slideUp 0.5s ease-out ${index * 0.1}s both`,
              border: "1px solid rgba(102, 126, 234, 0.1)"
            }}>
              <div style={{
                fontSize: "32px",
                marginBottom: "10px",
                textAlign: "center"
              }}>
                {model.icon}
              </div>
              <h4 style={{
                fontSize: "14px",
                fontWeight: "600",
                color: "#4a5568",
                marginBottom: "10px",
                textAlign: "center",
                textTransform: "uppercase",
                letterSpacing: "0.5px"
              }}>
                {model.name}
              </h4>
              <div style={{
                height: "6px",
                background: "#e2e8f0",
                borderRadius: "10px",
                overflow: "hidden",
                marginTop: "10px"
              }}>
                <div style={{
                  width: `${model.progress}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${model.color}, ${model.color}dd)`,
                  borderRadius: "10px",
                  animation: "progressFill 2s ease-out infinite"
                }} />
              </div>
              <p style={{
                fontSize: "12px",
                color: "#718096",
                marginTop: "8px",
                textAlign: "center"
              }}>
                {model.progress}% complete
              </p>
            </div>
          ))}
        </div>

        {/* Status Timeline */}
        <div style={{
          width: "100%",
          maxWidth: "600px",
          marginTop: "20px"
        }}>
          {[
            "Analyzing customer patterns...",
            "Training neural networks...",
            "Optimizing model parameters...",
            "Generating insights..."
          ].map((status, index) => (
            <div key={index} style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              padding: "10px",
              opacity: loading ? 1 - (index * 0.2) : 1,
              animation: `fadeIn 0.5s ease-out ${index * 0.2}s both`
            }}>
              <div style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: index === 0 ? "#4caf50" : "#cbd5e0",
                animation: index === 0 ? "pulse 1.5s ease-in-out infinite" : "none"
              }} />
              <span style={{
                color: index === 0 ? "#2d3748" : "#a0aec0",
                fontSize: "14px",
                fontWeight: index === 0 ? "500" : "400"
              }}>
                {status}
              </span>
            </div>
          ))}
        </div>

        {/* Animated keyframes */}
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
          
          @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          
          @keyframes fadeIn {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
          }
          
          @keyframes progressFill {
            0% { width: 0%; }
            50% { width: 100%; }
            100% { width: 0%; }
          }
        `}</style>
      </div>
    );
  }

  // COMPLETELY UNCHANGED RETURN STATEMENT - Only the structure, all logic preserved
  return (
    <div style={{ 
      padding: "30px",
      background: "#f8fafc",
      borderRadius: "24px",
      margin: "10px"
    }}>
      <div style={{
        marginBottom: "30px",
        padding: "20px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        borderRadius: "16px",
        color: "white"
      }}>
        <h1 style={{ 
          fontSize: "32px", 
          fontWeight: "700",
          marginBottom: "10px",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          <span>🤖</span> Machine Learning Insights
        </h1>
        <p style={{ 
          fontSize: "16px", 
          opacity: 0.9,
          margin: 0
        }}>
          Advanced analytics powered by AI • Real-time predictions • Actionable insights
        </p>
      </div>

      {/* Customer Segmentation */}
      <CustomerSegmentation data={segmentation} />

      {/* Churn Prediction */}
      <ChurnModel data={churnData} />

      {/* Product Demand */}
      <ProductDemand data={productData} />

      {/* CLV Prediction */}
      <CLVResult data={clvData} />
    </div>
  );
};

export default MLAnalysis;