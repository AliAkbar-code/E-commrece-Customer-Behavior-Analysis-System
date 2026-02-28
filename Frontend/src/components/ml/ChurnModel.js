// src/components/ml/ChurnModel.jsx
import React from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const ChurnModel = ({ data }) => {
  if (!data) return <p>No churn data available.</p>;

  // Prepare data for charts (using EXISTING data only)
  const riskDistributionData = [
    { name: "High Risk", value: data.high_risk_customers || 0 },
    { name: "Low Risk", value: data.low_risk_customers || 0 }
  ];

  const churnStatusData = data.top_10_high_risk ? [
    { name: "Actual Churned", value: data.top_10_high_risk.filter(c => c.Churn === 1).length },
    { name: "Actual Active", value: data.top_10_high_risk.filter(c => c.Churn === 0).length }
  ] : [];

  // Colors for charts
  const RISK_COLORS = ['#F44336', '#4CAF50']; // Red for high risk, Green for low risk
  const STATUS_COLORS = ['#FF8042', '#0088FE']; // Orange for churned, Blue for active

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>📈 Churn Prediction Model</h2>
      
      {/* ADDED: Charts Section */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "30px" }}>
        {/* Risk Distribution Pie Chart */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
          <h3 style={{ marginTop: 0 }}>Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={riskDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={60}
                fill="#8884d8"
                dataKey="value"
              >
                {riskDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={RISK_COLORS[index % RISK_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Model Performance Gauge */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
          <h3 style={{ marginTop: 0 }}>Model Performance</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                <span>Accuracy: {data.accuracy ?? 0}%</span>
                <span>ROC AUC: {data.roc_auc ?? 0}</span>
              </div>
              <div style={{ width: "100%", backgroundColor: "#e0e0e0", borderRadius: "10px", height: "20px" }}>
                <div 
                  style={{ 
                    width: `${data.accuracy ?? 0}%`, 
                    backgroundColor: "#4CAF50", 
                    borderRadius: "10px", 
                    height: "20px",
                    transition: "width 0.3s ease"
                  }}
                />
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                <span>Churn Rate: {data.churn_rate ?? 0}%</span>
              </div>
              <div style={{ width: "100%", backgroundColor: "#e0e0e0", borderRadius: "10px", height: "20px" }}>
                <div 
                  style={{ 
                    width: `${data.churn_rate ?? 0}%`, 
                    backgroundColor: "#F44336", 
                    borderRadius: "10px", 
                    height: "20px",
                    transition: "width 0.3s ease"
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* If top_10_high_risk exists, show actual vs predicted chart */}
        {data.top_10_high_risk && churnStatusData.length > 0 && (
          <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px", gridColumn: "span 2" }}>
            <h3 style={{ marginTop: 0 }}>High-Risk Customers: Actual vs Predicted</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={churnStatusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8884d8">
                  {churnStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_COLORS[index % STATUS_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* YOUR EXISTING METRICS - COMPLETELY UNCHANGED */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", marginBottom: "20px" }}>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Model Accuracy:</strong>
          <div style={{ fontSize: "24px", color: "#4CAF50" }}>{data.accuracy ?? 0}%</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>ROC AUC Score:</strong>
          <div style={{ fontSize: "24px", color: "#2196F3" }}>{data.roc_auc ?? 0}</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>High Risk Customers:</strong>
          <div style={{ fontSize: "24px", color: "#F44336" }}>{data.high_risk_customers ?? 0}</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Low Risk Customers:</strong>
          <div style={{ fontSize: "24px", color: "#4CAF50" }}>{data.low_risk_customers ?? 0}</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Total Customers:</strong>
          <div style={{ fontSize: "24px", color: "#FF9800" }}>{data.total_customers ?? 0}</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Actual Churn Rate:</strong>
          <div style={{ fontSize: "24px", color: "#9C27B0" }}>{data.churn_rate ?? 0}%</div>
        </div>
      </div>
      
      {/* YOUR EXISTING TOP 10 HIGH-RISK CUSTOMERS TABLE - COMPLETELY UNCHANGED */}
      {data.top_10_high_risk && (
        <div style={{ marginTop: "20px" }}>
          <h3>Top 10 High-Risk Customers</h3>
          <div style={{ maxHeight: "400px", overflowY: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ border: "1px solid #ddd", padding: "8px", backgroundColor: "#f2f2f2" }}>Customer ID</th>
                  <th style={{ border: "1px solid #ddd", padding: "8px", backgroundColor: "#f2f2f2" }}>Churn Probability</th>
                  <th style={{ border: "1px solid #ddd", padding: "8px", backgroundColor: "#f2f2f2" }}>Prediction</th>
                  <th style={{ border: "1px solid #ddd", padding: "8px", backgroundColor: "#f2f2f2" }}>Actual</th>
                </tr>
              </thead>
              <tbody>
                {data.top_10_high_risk.map((customer, idx) => (
                  <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#f9f9f9" : "white" }}>
                    <td style={{ border: "1px solid #ddd", padding: "8px" }}>{customer["Customer ID"]}</td>
                    <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                      <span style={{
                        padding: "3px 8px",
                        borderRadius: "3px",
                        backgroundColor: customer.Churn_Probability > 0.7 ? "#ffebee" : "#fff3e0",
                        color: customer.Churn_Probability > 0.7 ? "#c62828" : "#ef6c00"
                      }}>
                        {(customer.Churn_Probability * 100).toFixed(2)}%
                      </span>
                    </td>
                    <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                      <span style={{
                        padding: "3px 8px",
                        borderRadius: "3px",
                        backgroundColor: customer.Churn_Prediction === 1 ? "#ffebee" : "#e8f5e8",
                        color: customer.Churn_Prediction === 1 ? "#c62828" : "#2e7d32"
                      }}>
                        {customer.Churn_Prediction === 1 ? "⚠️ High Risk" : "✅ Low Risk"}
                      </span>
                    </td>
                    <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                      <span style={{
                        padding: "3px 8px",
                        borderRadius: "3px",
                        backgroundColor: customer.Churn === 1 ? "#ffebee" : "#e8f5e8",
                        color: customer.Churn === 1 ? "#c62828" : "#2e7d32"
                      }}>
                        {customer.Churn === 1 ? "Churned" : "Active"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChurnModel;