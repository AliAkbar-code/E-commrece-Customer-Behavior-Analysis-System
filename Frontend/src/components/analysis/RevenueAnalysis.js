import React, { useEffect, useState } from "react";
import axios from "axios";

const RevenueAnalysis = ({ datasetId }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [timeframe, setTimeframe] = useState("monthly");

  useEffect(() => {
    if (!datasetId) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          "http://127.0.0.1:8000/api/analysis/revenue_trends",
          { params: { dataset_id: datasetId } }
        );

        if (res.data) {
          setData(res.data);
        } else {
          setError("No revenue data received");
        }
      } catch (err) {
        console.error("Revenue Analysis Error:", err);
        setError(err.response?.data?.message || "Failed to fetch revenue analysis");
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [datasetId]);

  // Inline styles
  const styles = {
    container: {
      padding: "24px",
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
      marginBottom: "24px",
      border: "1px solid #eaeaea",
    },
    header: {
      margin: "0 0 24px 0",
      color: "#2c3e50",
      fontSize: "26px",
      fontWeight: "600",
      position: "relative",
      paddingBottom: "12px",
    },
    headerUnderline: {
      position: "absolute",
      bottom: "0",
      left: "0",
      width: "60px",
      height: "4px",
      backgroundColor: "#27ae60",
      borderRadius: "2px",
    },
    timeFilters: {
      display: "flex",
      gap: "8px",
      marginBottom: "24px",
      flexWrap: "wrap",
    },
    filterButton: {
      padding: "8px 16px",
      backgroundColor: "#f8f9fa",
      border: "1px solid #e0e0e0",
      borderRadius: "6px",
      fontSize: "14px",
      fontWeight: "500",
      cursor: "pointer",
      color: "#555",
      transition: "all 0.2s ease",
    },
    activeFilter: {
      backgroundColor: "#27ae60",
      color: "white",
      borderColor: "#27ae60",
    },
    kpiGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
      marginBottom: "30px",
    },
    kpiCard: {
      backgroundColor: "#f8fafc",
      padding: "24px",
      borderRadius: "10px",
      borderLeft: "5px solid",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
      transition: "all 0.3s ease",
      textAlign: "center",
    },
    kpiCardRevenue: {
      borderLeftColor: "#27ae60",
    },
    kpiCardQuantity: {
      borderLeftColor: "#3498db",
    },
    kpiCardAOV: {
      borderLeftColor: "#9b59b6",
    },
    kpiTitle: {
      margin: "0 0 12px 0",
      fontSize: "14px",
      color: "#7f8c8d",
      fontWeight: "500",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
    },
    kpiIcon: {
      fontSize: "18px",
    },
    kpiValue: {
      margin: "0",
      fontSize: "32px",
      fontWeight: "700",
      color: "#2c3e50",
    },
    revenueValue: {
      color: "#27ae60",
    },
    quantityValue: {
      color: "#3498db",
    },
    aovValue: {
      color: "#9b59b6",
    },
    kpiSubtitle: {
      margin: "8px 0 0 0",
      fontSize: "13px",
      color: "#95a5a6",
      fontStyle: "italic",
    },
    insightsContainer: {
      backgroundColor: "#f8fafc",
      borderRadius: "10px",
      padding: "24px",
      marginTop: "30px",
      border: "1px solid #eaeaea",
    },
    insightsTitle: {
      margin: "0 0 16px 0",
      color: "#2c3e50",
      fontSize: "18px",
      fontWeight: "600",
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    insightsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "20px",
    },
    insightCard: {
      padding: "16px",
      backgroundColor: "white",
      borderRadius: "8px",
      border: "1px solid #eaeaea",
    },
    insightLabel: {
      fontSize: "13px",
      color: "#7f8c8d",
      marginBottom: "8px",
    },
    insightValue: {
      fontSize: "20px",
      fontWeight: "600",
      color: "#2c3e50",
    },
    loadingContainer: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "60px 20px",
      textAlign: "center",
    },
    spinner: {
      width: "50px",
      height: "50px",
      border: "5px solid #f3f3f3",
      borderTop: "5px solid #27ae60",
      borderRadius: "50%",
      animation: "spin 1s linear infinite",
      marginBottom: "24px",
    },
    message: {
      padding: "20px",
      borderRadius: "8px",
      margin: "20px 0",
      textAlign: "center",
      fontSize: "16px",
    },
    messageInfo: {
      backgroundColor: "#e8f4fc",
      color: "#2980b9",
      borderLeft: "4px solid #3498db",
    },
    messageWarning: {
      backgroundColor: "#fef9e7",
      color: "#f39c12",
      borderLeft: "4px solid #f1c40f",
    },
    messageError: {
      backgroundColor: "#fdedec",
      color: "#e74c3c",
      borderLeft: "4px solid #e74c3c",
    },
    statsBreakdown: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "20px",
      marginTop: "30px",
    },
    breakdownCard: {
      backgroundColor: "#f8fafc",
      padding: "20px",
      borderRadius: "10px",
      border: "1px solid #eaeaea",
    },
    breakdownTitle: {
      margin: "0 0 16px 0",
      color: "#2c3e50",
      fontSize: "16px",
      fontWeight: "600",
    },
    breakdownItem: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 0",
      borderBottom: "1px solid #eaeaea",
    },
    breakdownLabel: {
      fontSize: "14px",
      color: "#7f8c8d",
    },
    breakdownValue: {
      fontSize: "16px",
      fontWeight: "500",
      color: "#2c3e50",
    },
  };

  // Add keyframes for spinner
  const spinKeyframes = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

 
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
        <style>{spinKeyframes}</style>
        <div style={styles.spinner}></div>
        <p style={{ fontSize: "16px", color: "#7f8c8d" }}>
          Analyzing revenue data...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ ...styles.message, ...styles.messageError }}>
        {error}
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{ ...styles.message, ...styles.messageWarning }}>
        No revenue data available.
      </div>
    );
  }

  // Helper functions
  const formatCurrency = (amount) => {
    if (!amount && amount !== 0) return "$0.00";
    const num = parseFloat(amount);
    
    if (num >= 1000000) {
      return `$${(num / 1000000).toFixed(2)}M`;
    } else if (num >= 1000) {
      return `$${(num / 1000).toFixed(2)}K`;
    } else {
      return `$${num.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    }
  };

  const formatNumber = (num) => {
    if (!num && num !== 0) return "0";
    const number = parseInt(num);
    
    if (number >= 1000000) {
      return `${(number / 1000000).toFixed(2)}M`;
    } else if (number >= 1000) {
      return `${(number / 1000).toFixed(1)}K`;
    } else {
      return number.toLocaleString();
    }
  };

  const formatAOV = (amount) => {
    if (!amount && amount !== 0) return "$0.00";
    return `$${parseFloat(amount).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // Calculations based on your data
  const totalRevenue = data.total_revenue || 0;
  const totalQuantity = data.total_quantity_sold || 0;
  const averageOrderValue = data.average_order_value || 0;
  
  // Calculate derived metrics
  const revenuePerItem = totalQuantity > 0 ? totalRevenue / totalQuantity : 0;
  const estimatedOrders = averageOrderValue > 0 ? Math.round(totalRevenue / averageOrderValue) : 0;
  const itemsPerOrder = estimatedOrders > 0 ? totalQuantity / estimatedOrders : 0;

  return (
    <div style={styles.container}>
      <style>{spinKeyframes}</style>
      
      <h2 style={styles.header}>
        Revenue Analysis
        <div style={styles.headerUnderline}></div>
      </h2>

      {/* Timeframe Filters */}
      <div style={styles.timeFilters}>
        {/* <button
          style={timeframe === "monthly" ? { ...styles.filterButton, ...styles.activeFilter } : styles.filterButton}
          onClick={() => setTimeframe("monthly")}
        >
          Monthly
        </button>
        <button
          style={timeframe === "quarterly" ? { ...styles.filterButton, ...styles.activeFilter } : styles.filterButton}
          onClick={() => setTimeframe("quarterly")}
        >
          Quarterly
        </button>
        <button
          style={timeframe === "yearly" ? { ...styles.filterButton, ...styles.activeFilter } : styles.filterButton}
          onClick={() => setTimeframe("yearly")}
        >
          Yearly
        </button> */}
      </div>

      {/* Main KPI Cards */}
      <div style={styles.kpiGrid}>
        <div 
          style={{ ...styles.kpiCard, ...styles.kpiCardRevenue }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0, 0, 0, 0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.05)";
          }}
        >
          <h3 style={styles.kpiTitle}>
            <span style={styles.kpiIcon}>💰</span> Total Revenue
          </h3>
          <p style={{ ...styles.kpiValue, ...styles.revenueValue }}>
            {formatCurrency(totalRevenue)}
          </p>
          <p style={styles.kpiSubtitle}>
            Total sales revenue generated
          </p>
        </div>

        <div 
          style={{ ...styles.kpiCard, ...styles.kpiCardQuantity }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0, 0, 0, 0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.05)";
          }}
        >
          <h3 style={styles.kpiTitle}>
            <span style={styles.kpiIcon}>📦</span> Total Quantity Sold
          </h3>
          <p style={{ ...styles.kpiValue, ...styles.quantityValue }}>
            {formatNumber(totalQuantity)}
          </p>
          <p style={styles.kpiSubtitle}>
            Total number of items sold
          </p>
        </div>

        <div 
          style={{ ...styles.kpiCard, ...styles.kpiCardAOV }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0, 0, 0, 0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.05)";
          }}
        >
          <h3 style={styles.kpiTitle}>
            <span style={styles.kpiIcon}>📊</span> Average Order Value
          </h3>
          <p style={{ ...styles.kpiValue, ...styles.aovValue }}>
            {formatAOV(averageOrderValue)}
          </p>
          <p style={styles.kpiSubtitle}>
            Average spend per order
          </p>
        </div>
      </div>

      {/* Derived Metrics */}
      <div style={styles.statsBreakdown}>
        <div style={styles.breakdownCard}>
          <h3 style={styles.breakdownTitle}>Revenue Breakdown</h3>
          
          <div style={styles.breakdownItem}>
            <span style={styles.breakdownLabel}>Revenue per Item</span>
            <span style={{ ...styles.breakdownValue, color: "#27ae60", fontWeight: "600" }}>
              {formatCurrency(revenuePerItem)}
            </span>
          </div>
          
          <div style={styles.breakdownItem}>
            <span style={styles.breakdownLabel}>Estimated Total Orders</span>
            <span style={{ ...styles.breakdownValue, color: "#3498db", fontWeight: "600" }}>
              {formatNumber(estimatedOrders)}
            </span>
          </div>
          
          <div style={styles.breakdownItem}>
            <span style={styles.breakdownLabel}>Average Items per Order</span>
            <span style={{ ...styles.breakdownValue, color: "#9b59b6", fontWeight: "600" }}>
              {itemsPerOrder.toFixed(1)}
            </span>
          </div>
          
          <div style={{ ...styles.breakdownItem, borderBottom: "none" }}>
            <span style={styles.breakdownLabel}>Total Transactions Value</span>
            <span style={{ ...styles.breakdownValue, color: "#e74c3c", fontWeight: "600" }}>
              {formatCurrency(totalRevenue)}
            </span>
          </div>
        </div>

        <div style={styles.breakdownCard}>
          <h3 style={styles.breakdownTitle}>Business Insights</h3>
          
          <div style={styles.breakdownItem}>
            <span style={styles.breakdownLabel}>Revenue Scale</span>
            <span style={{ ...styles.breakdownValue, color: totalRevenue > 100000000 ? "#27ae60" : "#f39c12", fontWeight: "600" }}>
              {totalRevenue > 100000000 ? "Large Scale" : "Medium Scale"}
            </span>
          </div>
          
          <div style={styles.breakdownItem}>
            <span style={styles.breakdownLabel}>Sales Volume</span>
            <span style={{ ...styles.breakdownValue, color: totalQuantity > 500000 ? "#27ae60" : "#f39c12", fontWeight: "600" }}>
              {totalQuantity > 500000 ? "High Volume" : "Moderate Volume"}
            </span>
          </div>
          
          <div style={styles.breakdownItem}>
            <span style={styles.breakdownLabel}>Order Value Tier</span>
            <span style={{ 
              ...styles.breakdownValue, 
              color: averageOrderValue > 5000 ? "#27ae60" : averageOrderValue > 1000 ? "#f39c12" : "#e74c3c", 
              fontWeight: "600" 
            }}>
              {averageOrderValue > 5000 ? "Premium" : averageOrderValue > 1000 ? "Standard" : "Economy"}
            </span>
          </div>
          
          <div style={{ ...styles.breakdownItem, borderBottom: "none" }}>
            <span style={styles.breakdownLabel}>Efficiency Ratio</span>
            <span style={{ 
              ...styles.breakdownValue, 
              color: revenuePerItem > 1000 ? "#27ae60" : "#f39c12", 
              fontWeight: "600" 
            }}>
              {revenuePerItem > 1000 ? "High Margin" : "Standard Margin"}
            </span>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div style={styles.insightsContainer}>
        <h3 style={styles.insightsTitle}>
          <span style={{ fontSize: "20px" }}>💡</span> Key Insights
        </h3>
        
        <div style={styles.insightsGrid}>
          <div style={styles.insightCard}>
            <div style={styles.insightLabel}>Revenue Performance</div>
            <div style={{ ...styles.insightValue, color: "#27ae60" }}>
              {totalRevenue > 500000000 ? "Exceptional" : totalRevenue > 100000000 ? "Strong" : "Good"}
            </div>
            <div style={{ fontSize: "12px", color: "#95a5a6", marginTop: "4px" }}>
              {totalRevenue > 500000000 ? "Top-tier revenue performance" : totalRevenue > 100000000 ? "Above average performance" : "Solid foundation"}
            </div>
          </div>
          
          <div style={styles.insightCard}>
            <div style={styles.insightLabel}>Sales Volume</div>
            <div style={{ ...styles.insightValue, color: "#3498db" }}>
              {totalQuantity > 1000000 ? "Massive" : totalQuantity > 500000 ? "High" : "Moderate"}
            </div>
            <div style={{ fontSize: "12px", color: "#95a5a6", marginTop: "4px" }}>
              {totalQuantity > 1000000 ? "Very high transaction volume" : totalQuantity > 500000 ? "Strong sales volume" : "Healthy sales activity"}
            </div>
          </div>
          
          <div style={styles.insightCard}>
            <div style={styles.insightLabel}>Customer Spending</div>
            <div style={{ ...styles.insightValue, color: "#9b59b6" }}>
              {averageOrderValue > 5000 ? "Premium" : averageOrderValue > 2000 ? "High" : "Standard"}
            </div>
            <div style={{ fontSize: "12px", color: "#95a5a6", marginTop: "4px" }}>
              {averageOrderValue > 5000 ? "High-value customer purchases" : averageOrderValue > 2000 ? "Good average spending" : "Standard purchase behavior"}
            </div>
          </div>
          
          <div style={styles.insightCard}>
            <div style={styles.insightLabel}>Operational Efficiency</div>
            <div style={{ ...styles.insightValue, color: revenuePerItem > 1000 ? "#27ae60" : "#f39c12" }}>
              {revenuePerItem > 1000 ? "High" : "Standard"}
            </div>
            <div style={{ fontSize: "12px", color: "#95a5a6", marginTop: "4px" }}>
              {revenuePerItem > 1000 ? "High revenue per item sold" : "Standard revenue generation per item"}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <div style={{ 
        marginTop: "30px", 
        padding: "20px", 
        backgroundColor: "#f0f7ff", 
        borderRadius: "10px",
        border: "1px solid #d1e3ff"
      }}>
        <h3 style={{ margin: "0 0 12px 0", color: "#2c3e50", fontSize: "16px", fontWeight: "600" }}>
          📋 Summary
        </h3>
        <p style={{ margin: "0", color: "#555", fontSize: "14px", lineHeight: "1.6" }}>
          Your business has generated <strong style={{color: "#27ae60"}}>{formatCurrency(totalRevenue)}</strong> in total revenue 
          from <strong style={{color: "#3498db"}}>{formatNumber(totalQuantity)}</strong> items sold. 
          With an average order value of <strong style={{color: "#9b59b6"}}>{formatAOV(averageOrderValue)}</strong>, 
          each item generates approximately <strong style={{color: "#e74c3c"}}>{formatCurrency(revenuePerItem)}</strong> in revenue.
          {averageOrderValue > 2000 ? " This indicates a premium customer base with high-value purchases." : 
           " This represents a healthy sales performance with room for growth in order value."}
        </p>
      </div>
    </div>
  );
};

export default RevenueAnalysis;