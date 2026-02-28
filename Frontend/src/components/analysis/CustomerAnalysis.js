import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

const CustomerAnalysis = ({ datasetId }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  useEffect(() => {
    if (!datasetId) {
      setData(null);
      setError(null);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          "http://127.0.0.1:8000/api/analysis/customer_behavior",
          { 
            params: { dataset_id: datasetId },
            timeout: 10000
          }
        );
        
        if (res.data) {
          setData(res.data);
        }
      } catch (err) {
        console.error("Customer Analysis Error:", err);
        setError(
          err.response?.data?.message || 
          err.message || 
          "Failed to fetch customer analysis"
        );
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [datasetId, refetchTrigger]);

  const handleRetry = () => {
    setRefetchTrigger(prev => prev + 1);
  };

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  const styles = {
    container: {
      padding: "20px",
      backgroundColor: "#fff",
      borderRadius: "8px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    },
    header: {
      margin: "0 0 20px 0",
      color: "#333",
      fontSize: "22px",
      fontWeight: "600",
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "20px",
      marginBottom: "30px",
    },
    statCard: {
      padding: "20px",
      backgroundColor: "#f8f9fa",
      borderRadius: "8px",
      textAlign: "center",
    },
    statTitle: {
      margin: "0 0 10px 0",
      fontSize: "14px",
      color: "#666",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
    },
    statValue: {
      margin: "0",
      fontSize: "28px",
      fontWeight: "bold",
      color: "#333",
    },
    statSubtext: {
      margin: "5px 0 0 0",
      fontSize: "12px",
      color: "#28a745",
    },
    chartRow: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
      gap: "20px",
      marginBottom: "20px",
    },
    chartContainer: {
      padding: "20px",
      backgroundColor: "#f8f9fa",
      borderRadius: "8px",
      height: "300px",
    },
    chartTitle: {
      margin: "0 0 15px 0",
      fontSize: "16px",
      fontWeight: "600",
      color: "#333",
    },
    retryButton: {
      padding: "8px 16px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "14px",
      marginTop: "10px",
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
      <div style={styles.container}>
        <h2 style={styles.header}>Customer Analysis</h2>
        <p style={{ color: "#666", margin: 0 }}>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <h2 style={styles.header}>Customer Analysis</h2>
        <p style={{ color: "#dc3545", marginBottom: "10px" }}>{error}</p>
        <button style={styles.retryButton} onClick={handleRetry}>
          Retry
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div style={styles.container}>
        <h2 style={styles.header}>Customer Analysis</h2>
        <p style={{ color: "#666", margin: 0 }}>
          No customer data available.
        </p>
      </div>
    );
  }

  // Prepare customer segment data
  const customerSegmentData = [];
  if (data.new_customers > 0) customerSegmentData.push({ name: "New Customers", value: data.new_customers });
  if (data.repeat_customers > 0) customerSegmentData.push({ name: "Repeat Customers", value: data.repeat_customers });
  
  const inactiveCustomers = (data.total_customers || 0) - (data.new_customers || 0) - (data.repeat_customers || 0);
  if (inactiveCustomers > 0) customerSegmentData.push({ name: "Inactive Customers", value: inactiveCustomers });

  // Prepare average spend data for bar chart
  const avgSpendData = [
    { name: "Avg Spend per Customer", value: data.avg_spend_per_customer || 0 }
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Customer Analysis</h2>
      
      {/* Key Metrics Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Total Customers</h3>
          <p style={styles.statValue}>{data.total_customers?.toLocaleString() || "0"}</p>
        </div>
        
        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Average Spend</h3>
          <p style={styles.statValue}>
            ${data.avg_spend_per_customer?.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            }) || "0.00"}
          </p>
        </div>
        
        {data.new_customers > 0 && (
          <div style={styles.statCard}>
            <h3 style={styles.statTitle}>New Customers</h3>
            <p style={styles.statValue}>{data.new_customers.toLocaleString()}</p>
          </div>
        )}
        
        {data.repeat_customers > 0 && (
          <div style={styles.statCard}>
            <h3 style={styles.statTitle}>Repeat Customers</h3>
            <p style={styles.statValue}>{data.repeat_customers.toLocaleString()}</p>
          </div>
        )}
      </div>

      {/* Charts for Total Customers and Average Spend */}
      <div style={styles.chartRow}>
        {/* Customer Segments Pie Chart - Shows total customer breakdown */}
        {customerSegmentData.length > 0 && (
          <div style={styles.chartContainer}>
            <h3 style={styles.chartTitle}>Customer Distribution</h3>
            <ResponsiveContainer width="100%" height="85%">
              <PieChart>
                <Pie
                  data={customerSegmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  dataKey="value"
                >
                  {customerSegmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => value.toLocaleString()} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Average Spend Bar Chart */}
        {data.avg_spend_per_customer > 0 && (
          <div style={styles.chartContainer}>
            <h3 style={styles.chartTitle}>Average Customer Spend</h3>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={avgSpendData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="name" />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Amount"]} />
                <Bar dataKey="value" fill="#8884d8">
                  <Cell fill="#8884d8" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Customer Comparison Chart */}
      {(data.new_customers > 0 || data.repeat_customers > 0) && (
        <div style={styles.chartContainer}>
          <h3 style={styles.chartTitle}>Customer Comparison</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart
              data={[
                { name: "New", customers: data.new_customers || 0 },
                { name: "Repeat", customers: data.repeat_customers || 0 },
                { name: "Inactive", customers: inactiveCustomers }
              ].filter(item => item.customers > 0)}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => value.toLocaleString()} />
              <Bar dataKey="customers" fill="#8884d8">
                {customerSegmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default CustomerAnalysis;