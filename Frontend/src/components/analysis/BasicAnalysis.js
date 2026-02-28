import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts";

const BasicAnalysis = ({ datasetId }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!datasetId) return;

    const fetchSummary = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          "http://127.0.0.1:8000/api/analysis/basic_summary",
          { params: { dataset_id: datasetId } }
        );
        setSummary(res.data);
      } catch (err) {
        console.error("Basic Analysis Error:", err);
        setError(err.response?.data?.message || "Failed to fetch basic analysis");
        setSummary(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [datasetId]);

  // Prepare chart data
  const getCustomerMetricData = () => {
    return [
      { name: "Total Customers", value: summary?.total_customers || 0 },
      { name: "Active Accounts", value: summary?.total_customers || 0 },
    ];
  };

  const getRevenueMetricData = () => {
    return [
      { name: "Revenue", value: summary?.total_revenue || 0 },
    ];
  };

  const getCustomerSegmentsData = () => {
    // Create sample segments based on revenue distribution
    const revenue = summary?.total_revenue || 0;
    const customers = summary?.total_customers || 1;
    const avgRevenue = revenue / customers;
    
    return [
      { name: "High Value", value: Math.round(customers * 0.2) },
      { name: "Medium Value", value: Math.round(customers * 0.5) },
      { name: "Low Value", value: customers - Math.round(customers * 0.7) },
    ].filter(segment => segment.value > 0);
  };

  const COLORS = ["#3b82f6", "#0d9488", "#f59e0b", "#ef4444", "#8b5cf6"];

  const styles = {
    container: {
      padding: "24px",
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      marginBottom: "24px",
      border: "1px solid #f0f0f0",
    },
    header: {
      margin: "0 0 24px 0",
      color: "#1a2634",
      fontSize: "20px",
      fontWeight: "600",
      letterSpacing: "-0.01em",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    headerDot: {
      width: "6px",
      height: "24px",
      backgroundColor: "#3b82f6",
      borderRadius: "3px",
      display: "inline-block",
    },
    updateDatasetSection: {
      backgroundColor: "#f0f9ff",
      border: "1px solid #bae6fd",
      borderRadius: "12px",
      padding: "20px",
      marginBottom: "24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "16px",
    },
    updateDatasetContent: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      flexWrap: "wrap",
    },
    updateIcon: {
      width: "48px",
      height: "48px",
      background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      fontSize: "24px",
    },
    updateText: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },
    updateTitle: {
      fontSize: "16px",
      fontWeight: "600",
      color: "#1e40af",
      margin: 0,
    },
    updateSubtitle: {
      fontSize: "14px",
      color: "#3b82f6",
      margin: 0,
    },
    updateButton: {
      background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
      color: "white",
      border: "none",
      borderRadius: "10px",
      padding: "12px 24px",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      transition: "all 0.2s ease",
      boxShadow: "0 4px 6px -1px rgba(59, 130, 246, 0.2)",
    },
    summaryCards: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "16px",
      marginBottom: "32px",
    },
    card: {
      backgroundColor: "#f8fafc",
      padding: "20px",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
      transition: "transform 0.1s ease, box-shadow 0.1s ease",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      textAlign: "left",
    },
    cardTitle: {
      margin: "0 0 8px 0",
      fontSize: "13px",
      fontWeight: "500",
      color: "#64748b",
      textTransform: "uppercase",
      letterSpacing: "0.03em",
    },
    cardValue: {
      margin: "0",
      fontSize: "28px",
      fontWeight: "600",
      color: "#0f172a",
      lineHeight: "1.2",
    },
    cardSubtext: {
      margin: "4px 0 0 0",
      fontSize: "12px",
      color: "#94a3b8",
    },
    revenueValue: {
      color: "#0d9488",
    },
    chartsContainer: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
      gap: "24px",
      marginTop: "24px",
    },
    chartWrapper: {
      backgroundColor: "#f8fafc",
      padding: "20px",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
    },
    chartTitle: {
      margin: "0 0 16px 0",
      fontSize: "16px",
      fontWeight: "500",
      color: "#1e293b",
    },
    loadingContainer: {
      padding: "40px 20px",
      textAlign: "center",
      color: "#64748b",
      fontSize: "15px",
      backgroundColor: "#f8fafc",
      borderRadius: "10px",
      border: "1px dashed #cbd5e1",
    },
    errorContainer: {
      padding: "16px 20px",
      color: "#b91c1c",
      backgroundColor: "#fef2f2",
      borderRadius: "8px",
      border: "1px solid #fee2e2",
      fontSize: "14px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    warningContainer: {
      padding: "16px 20px",
      color: "#854d0e",
      backgroundColor: "#fef9c3",
      borderRadius: "8px",
      border: "1px solid #fef08a",
      fontSize: "14px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    emptyContainer: {
      padding: "40px 20px",
      textAlign: "center",
      color: "#64748b",
      backgroundColor: "#f8fafc",
      borderRadius: "10px",
      border: "1px dashed #cbd5e1",
      fontSize: "15px",
    },
  };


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
      <div style={styles.loadingContainer}>
        <div style={{ marginBottom: "12px" }}>
          <span style={{ fontSize: "24px" }}>⏳</span>
        </div>
        Loading basic analysis...
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <span style={{ fontSize: "18px" }}>⚠️</span>
        {error}
      </div>
    );
  }

  if (!summary) {
    return (
      <div style={styles.warningContainer}>
        <span style={{ fontSize: "18px" }}>📋</span>
        No data available
      </div>
    );
  }

  const customerMetricData = getCustomerMetricData();
  const revenueMetricData = getRevenueMetricData();
  const customerSegmentsData = getCustomerSegmentsData();

  return (
    <div style={styles.container}>
      {/* Update Dataset Section - New consistent UI */}
      <div style={styles.updateDatasetSection}>
        <div style={styles.updateDatasetContent}>
          <div style={styles.updateIcon}>
            📊
          </div>
          <div style={styles.updateText}>
            <h4 style={styles.updateTitle}>Current Dataset: {datasetId}</h4>
            <p style={styles.updateSubtitle}>
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
        <button 
          style={styles.updateButton}
          onClick={() => window.location.reload()} // This will be replaced with actual update logic
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(59, 130, 246, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(59, 130, 246, 0.2)';
          }}
        >
          <span>🔄</span>
          Update Dataset
        </button>
      </div>

      <h2 style={styles.header}>
        <span style={styles.headerDot}></span>
        Basic Analysis Dashboard
      </h2>
      
      {/* Summary Cards - Keep original cards for quick metrics */}
      <div style={styles.summaryCards}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Total Customers</h3>
          <p style={styles.cardValue}>
            {summary.total_customers?.toLocaleString() || "0"}
          </p>
          <p style={styles.cardSubtext}>active accounts</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Total Revenue</h3>
          <p style={{ ...styles.cardValue, ...styles.revenueValue }}>
            ${summary.total_revenue?.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            }) || "0.00"}
          </p>
          <p style={styles.cardSubtext}>lifetime value</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Avg Revenue/Customer</h3>
          <p style={styles.cardValue}>
            ${(summary.total_revenue / summary.total_customers || 0).toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
          <p style={styles.cardSubtext}>per customer</p>
        </div>
      </div>

      {/* Charts Section */}
      <div style={styles.chartsContainer}>
        {/* Customer Bar Chart */}
        <div style={styles.chartWrapper}>
          <h3 style={styles.chartTitle}>Customer Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={customerMetricData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#ffffff", 
                  border: "1px solid #e2e8f0",
                  borderRadius: "6px"
                }}
              />
              <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Bar Chart */}
        <div style={styles.chartWrapper}>
          <h3 style={styles.chartTitle}>Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={revenueMetricData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#ffffff", 
                  border: "1px solid #e2e8f0",
                  borderRadius: "6px"
                }}
                formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
              />
              <Bar dataKey="value" fill="#0d9488" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default BasicAnalysis;