// src/components/ml/CLVResult.jsx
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
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis
} from "recharts";

const CLVResult = ({ data }) => {
  if (!data || data.length === 0) return <p>No CLV data available.</p>;

  // Prepare data for charts (using EXISTING data only)
  const chartData = data.map(cust => ({
    id: cust["Customer ID"],
    frequency: cust.Frequency,
    monetary: cust.Monetary,
    clv: cust.CLV
  }));

  // Sort and get top 10 customers by CLV
  const top10ByCLV = [...chartData]
    .sort((a, b) => b.clv - a.clv)
    .slice(0, 10)
    .map((cust, index) => ({
      ...cust,
      name: cust.id.length > 10 ? cust.id.substring(0, 10) + '...' : cust.id
    }));

  // Create CLV segments
  const clvValues = chartData.map(c => c.clv);
  const maxCLV = Math.max(...clvValues);
  const minCLV = Math.min(...clvValues);
  const avgCLV = clvValues.reduce((sum, val) => sum + val, 0) / clvValues.length;

  // Group customers into CLV tiers
  const tiers = [
    { name: "High Value", threshold: avgCLV * 1.5, color: "#4CAF50" },
    { name: "Medium Value", threshold: avgCLV * 0.5, color: "#FFC107" },
    { name: "Low Value", threshold: 0, color: "#F44336" }
  ];

  const tierData = tiers.map(tier => {
    let count;
    if (tier.name === "High Value") {
      count = chartData.filter(c => c.clv >= avgCLV * 1.5).length;
    } else if (tier.name === "Medium Value") {
      count = chartData.filter(c => c.clv >= avgCLV * 0.5 && c.clv < avgCLV * 1.5).length;
    } else {
      count = chartData.filter(c => c.clv < avgCLV * 0.5).length;
    }
    return { ...tier, count };
  });

  // Colors for charts
  const COLORS = ['#4CAF50', '#FFC107', '#F44336', '#2196F3', '#9C27B0', '#FF9800'];

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>💰 Customer Lifetime Value (CLV)</h2>
      
      {/* Summary Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "15px", marginBottom: "20px" }}>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Total Customers:</strong>
          <div style={{ fontSize: "24px", color: "#1976D2" }}>{data.length}</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Average CLV:</strong>
          <div style={{ fontSize: "24px", color: "#388E3C" }}>${avgCLV.toFixed(2)}</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Highest CLV:</strong>
          <div style={{ fontSize: "24px", color: "#F57C00" }}>${maxCLV.toFixed(2)}</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Total Value:</strong>
          <div style={{ fontSize: "24px", color: "#7B1FA2" }}>${clvValues.reduce((sum, val) => sum + val, 0).toFixed(2)}</div>
        </div>
      </div>
      
      {/* Charts Section */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "30px" }}>
        {/* CLV Distribution Pie Chart */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
          <h3 style={{ marginTop: 0 }}>CLV Tier Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={tierData}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={({ name, count }) => `${name}: ${count}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {tierData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top 10 Customers Bar Chart */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
          <h3 style={{ marginTop: 0 }}>Top 10 Customers by CLV</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={top10ByCLV} layout="vertical" margin={{ left: 70 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={70} />
              <Tooltip 
                formatter={(value) => `$${value.toFixed(2)}`}
                labelFormatter={(label) => `Customer: ${label}`}
              />
              <Bar dataKey="clv" fill="#8884d8">
                {top10ByCLV.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Scatter Plot: Frequency vs Monetary with CLV as size */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px", gridColumn: "span 2" }}>
          <h3 style={{ marginTop: 0 }}>Customer Value Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                type="number" 
                dataKey="frequency" 
                name="Frequency" 
                label={{ value: 'Purchase Frequency', position: 'bottom', offset: 0 }}
              />
              <YAxis 
                type="number" 
                dataKey="monetary" 
                name="Monetary" 
                label={{ value: 'Avg Transaction ($)', angle: -90, position: 'left' }}
              />
              <ZAxis type="number" dataKey="clv" range={[50, 400]} name="CLV" />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                formatter={(value, name) => {
                  if (name === "Monetary" || name === "CLV") return `$${value.toFixed(2)}`;
                  return value;
                }}
              />
              <Scatter name="Customers" data={chartData} fill="#8884d8">
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={
                      entry.clv >= avgCLV * 1.5 ? '#4CAF50' :
                      entry.clv >= avgCLV * 0.5 ? '#FFC107' : '#F44336'
                    } 
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Customer Details Table - Value Bar Removed */}
      <h3>Customer Lifetime Value Details</h3>
      <div style={{ maxHeight: "400px", overflowY: "auto" }}>
        <table className="ml-table">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Frequency</th>
              <th>Monetary ($)</th>
              <th>CLV ($)</th>
              <th>Tier</th>
            </tr>
          </thead>
          <tbody>
            {data.map((cust) => {
              // Determine tier for each customer
              const tier = cust.CLV >= avgCLV * 1.5 ? "High Value" :
                          cust.CLV >= avgCLV * 0.5 ? "Medium Value" : "Low Value";
              
              const tierColor = tier === "High Value" ? "#4CAF50" :
                               tier === "Medium Value" ? "#FFC107" : "#F44336";
              
              return (
                <tr key={cust["Customer ID"]}>
                  <td><strong>{cust["Customer ID"]}</strong></td>
                  <td>{cust.Frequency}</td>
                  <td>${cust.Monetary.toFixed(2)}</td>
                  <td><strong>${cust.CLV.toFixed(2)}</strong></td>
                  <td>
                    <span style={{
                      padding: "3px 8px",
                      borderRadius: "3px",
                      backgroundColor: tierColor,
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "12px"
                    }}>
                      {tier}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CLVResult;