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
} from "recharts";

const ProductAnalysis = ({ datasetId }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!datasetId) return;

    const fetchSummary = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/analysis/product_summary",
          { params: { dataset_id: datasetId } }
        );
        setSummary(response.data);
      } catch (err) {
        console.error("Product Analysis Error:", err);
        setError(err.response?.data?.message || "Failed to fetch product analysis");
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [datasetId]);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"];

  const styles = {
    container: {
      padding: "20px",
      backgroundColor: "#fff",
      borderRadius: "8px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      marginBottom: "20px",
    },
    header: {
      margin: "0 0 20px 0",
      color: "#333",
      fontSize: "22px",
      fontWeight: "600",
    },
    summaryCards: {
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
      marginBottom: "30px",
    },
    card: {
      flex: "1",
      minWidth: "200px",
      padding: "20px",
      backgroundColor: "#f8f9fa",
      borderRadius: "8px",
      borderLeft: "4px solid #dc3545",
    },
    cardTitle: {
      margin: "0 0 10px 0",
      fontSize: "14px",
      color: "#666",
    },
    cardValue: {
      margin: "0",
      fontSize: "28px",
      fontWeight: "bold",
      color: "#333",
    },
    revenueValue: {
      color: "#28a745",
    },
    chartContainer: {
      marginTop: "30px",
      marginBottom: "30px",
      padding: "20px",
      backgroundColor: "#f8f9fa",
      borderRadius: "8px",
    },
    chartTitle: {
      margin: "0 0 20px 0",
      fontSize: "18px",
      fontWeight: "500",
      color: "#333",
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
  if (loading) return <p style={{padding: "20px", textAlign: "center"}}>Loading product analysis...</p>;
  if (error) return <p style={{padding: "20px", color: "#dc3545", backgroundColor: "#f8d7da", borderRadius: "4px"}}>Error: {error}</p>;
  if (!summary) return <p style={{padding: "20px", color: "#856404", backgroundColor: "#fff3cd", borderRadius: "4px"}}>No product data available.</p>;

  const topProducts = summary.top_products || summary.products || [];
  const chartData = topProducts.slice(0, 10).map((product, index) => ({
    name: product.product_name || product.name || `Product ${index + 1}`,
    revenue: product.revenue || product.total_sales || 0,
  }));

  const totalRevenue = summary.total_revenue || 0;
  const pieData = chartData.slice(0, 5).map(item => ({
    name: item.name,
    value: item.revenue,
  }));

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Product Analysis Dashboard</h2>
      
      {/* Summary Cards */}
      <div style={styles.summaryCards}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Total Revenue</h3>
          <p style={{ ...styles.cardValue, ...styles.revenueValue }}>
            ${totalRevenue.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>
        
        <div style={{...styles.card, borderLeftColor: "#007bff"}}>
          <h3 style={styles.cardTitle}>Total Products</h3>
          <p style={styles.cardValue}>{summary.total_products || topProducts.length}</p>
        </div>
      </div>

      {chartData.length > 0 && (
        <>
          {/* Revenue Bar Chart */}
          <div style={styles.chartContainer}>
            <h3 style={styles.chartTitle}>Top Products Revenue</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 70,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name" 
                  angle={-45} 
                  textAnchor="end"
                  height={70}
                  interval={0}
                />
                <YAxis />
                <Tooltip 
                  formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
                />
                <Legend />
                <Bar dataKey="revenue" fill="#8884d8" name="Revenue ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Distribution Pie Chart */}
          <div style={styles.chartContainer}>
            <h3 style={styles.chartTitle}>Revenue Distribution (Top 5 Products)</h3>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={(entry) => `${entry.name}: $${entry.value.toLocaleString()}`}
                  outerRadius={150}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Product List */}
          <div style={styles.chartContainer}>
            <h3 style={styles.chartTitle}>Product Details</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f2f2f2" }}>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "2px solid #ddd" }}>Product Name</th>
                  <th style={{ padding: "12px", textAlign: "right", borderBottom: "2px solid #ddd" }}>Revenue ($)</th>
                </tr>
              </thead>
              <tbody>
                {chartData.map((product, index) => (
                  <tr key={index} style={{ borderBottom: "1px solid #ddd" }}>
                    <td style={{ padding: "10px", textAlign: "left" }}>{product.name}</td>
                    <td style={{ padding: "10px", textAlign: "right", color: "#28a745" }}>
                      ${product.revenue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductAnalysis;