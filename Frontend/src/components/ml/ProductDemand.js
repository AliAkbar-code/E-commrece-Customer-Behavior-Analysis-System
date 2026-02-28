// src/components/ml/ProductDemand.jsx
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
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

const ProductDemand = ({ data }) => {
  if (!data || data.length === 0) return <p>No product demand data available.</p>;

  // Prepare data for charts (using EXISTING data only)
  const chartData = data.map(item => ({
    name: item["Product Category"],
    demand: item.Predicted_Demand
  }));

  // Sort data for better visualization
  const sortedData = [...chartData].sort((a, b) => b.demand - a.demand);
  
  // Colors for pie chart
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FF6B6B', '#4ECDC4'];

  // Calculate total demand and percentages
  const totalDemand = chartData.reduce((sum, item) => sum + item.demand, 0);
  const pieData = chartData.map(item => ({
    ...item,
    percentage: ((item.demand / totalDemand) * 100).toFixed(1)
  }));

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>📦 Product Demand Model</h2>
      
      {/* ADDED: Summary Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "15px", marginBottom: "20px" }}>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Total Categories:</strong>
          <div style={{ fontSize: "24px", color: "#1976D2" }}>{data.length}</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Avg Demand:</strong>
          <div style={{ fontSize: "24px", color: "#388E3C" }}>{(totalDemand / data.length).toFixed(2)}</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Highest Demand:</strong>
          <div style={{ fontSize: "24px", color: "#F57C00" }}>{sortedData[0]?.demand.toFixed(2)}</div>
          <div style={{ fontSize: "12px", color: "#666" }}>{sortedData[0]?.name}</div>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          <strong>Lowest Demand:</strong>
          <div style={{ fontSize: "24px", color: "#7B1FA2" }}>{sortedData[sortedData.length-1]?.demand.toFixed(2)}</div>
          <div style={{ fontSize: "12px", color: "#666" }}>{sortedData[sortedData.length-1]?.name}</div>
        </div>
      </div>
      
      {/* ADDED: Charts Section */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "30px" }}>
        {/* Bar Chart - Demand by Category */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
          <h3 style={{ marginTop: 0 }}>Demand by Product Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sortedData} layout="vertical" margin={{ left: 100 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={100} />
              <Tooltip formatter={(value) => value.toFixed(2)} />
              <Bar dataKey="demand" fill="#8884d8">
                {sortedData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Demand Distribution */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
          <h3 style={{ marginTop: 0 }}>Demand Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={({ name, percentage }) => `${name}: ${percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="demand"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => value.toFixed(2)} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart - Demand Trend (if categories can be ordered) */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px", gridColumn: "span 2" }}>
          <h3 style={{ marginTop: 0 }}>Demand Comparison</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={sortedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} interval={0} />
              <YAxis />
              <Tooltip formatter={(value) => value.toFixed(2)} />
              <Legend />
              <Line type="monotone" dataKey="demand" stroke="#8884d8" strokeWidth={2} dot={{ fill: '#8884d8', r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* YOUR EXISTING TABLE - ENHANCED WITH VISUAL ELEMENTS BUT STRUCTURE UNCHANGED */}
      <h3>Detailed Demand Data</h3>
      <div style={{ maxHeight: "400px", overflowY: "auto" }}>
        <table className="ml-table">
          <thead>
            <tr>
              <th>Product Category</th>
              <th>Predicted Demand</th>
              <th>% of Total</th>
              <th>Demond Bar</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => {
              const percentage = (item.Predicted_Demand / totalDemand * 100).toFixed(1);
              return (
                <tr key={index}>
                  <td><strong>{item["Product Category"]}</strong></td>
                  <td>{item.Predicted_Demand.toFixed(0)} units</td>
                  <td>{percentage}%</td>
                  <td style={{ width: "200px" }}>
                    <div style={{ 
                      width: "100%", 
                      backgroundColor: "#e0e0e0", 
                      borderRadius: "10px", 
                      height: "20px" 
                    }}>
                      <div style={{ 
                        width: `${percentage}%`, 
                        backgroundColor: COLORS[index % COLORS.length], 
                        borderRadius: "10px", 
                        height: "20px",
                        transition: "width 0.3s ease"
                      }} />
                    </div>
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

export default ProductDemand;