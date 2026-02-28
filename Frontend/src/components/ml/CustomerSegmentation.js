// src/components/ml/CustomerSegmentation.jsx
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

const CustomerSegmentation = ({ data }) => {
  if (!data || data.length === 0) return <p>No segmentation data available.</p>;

  // Group customers by segment for summary stats (YOUR EXISTING LOGIC - UNCHANGED)
  const segmentSummary = data.reduce((acc, cust) => {
    const segment = cust.Segment;
    if (!acc[segment]) {
      acc[segment] = {
        count: 0,
        totalMonetary: 0,
        avgRecency: 0,
        avgFrequency: 0,
      };
    }
    acc[segment].count += 1;
    acc[segment].totalMonetary += cust.Monetary;
    acc[segment].avgRecency += cust.Recency;
    acc[segment].avgFrequency += cust.Frequency;
    return acc;
  }, {});

  // Calculate averages (YOUR EXISTING LOGIC - UNCHANGED)
  Object.keys(segmentSummary).forEach((segment) => {
    const count = segmentSummary[segment].count;
    segmentSummary[segment].avgRecency = (segmentSummary[segment].avgRecency / count).toFixed(1);
    segmentSummary[segment].avgFrequency = (segmentSummary[segment].avgFrequency / count).toFixed(1);
    segmentSummary[segment].totalMonetary = segmentSummary[segment].totalMonetary.toFixed(2);
  });

  // Prepare data for charts (using YOUR EXISTING segmentSummary data - NO DUMMY DATA)
  const chartData = Object.keys(segmentSummary).map(segment => ({
    name: segment,
    count: segmentSummary[segment].count,
    revenue: parseFloat(segmentSummary[segment].totalMonetary),
    avgRecency: parseFloat(segmentSummary[segment].avgRecency),
    avgFrequency: parseFloat(segmentSummary[segment].avgFrequency)
  }));

  // Colors for segments (matching your existing color scheme)
  const COLORS = ['#4CAF50', '#8BC34A', '#FFC107', '#F44336'];

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>📊 Customer Segmentation</h2>
      
      {/* ADDED: Chart Visualizations */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "30px" }}>
        {/* Pie Chart - Segment Distribution */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
          <h3 style={{ marginTop: 0 }}>Segment Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart - Revenue by Segment */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
          <h3 style={{ marginTop: 0 }}>Revenue by Segment</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
              <Bar dataKey="revenue" fill="#8884d8">
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart - Frequency by Segment */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
          <h3 style={{ marginTop: 0 }}>Average Frequency by Segment</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="avgFrequency" fill="#8884d8">
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart - Recency by Segment */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
          <h3 style={{ marginTop: 0 }}>Average Recency by Segment</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="avgRecency" fill="#8884d8">
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* YOUR EXISTING SEGMENT SUMMARY TABLE - COMPLETELY UNCHANGED */}
      <div style={{ marginBottom: "20px" }}>
        <h3>Segment Summary</h3>
        <table className="ml-table">
          <thead>
            <tr>
              <th>Segment</th>
              <th>Customer Count</th>
              <th>Avg Recency (days)</th>
              <th>Avg Frequency</th>
              <th>Total Revenue</th>
            </tr>
          </thead>
          <tbody>
            {Object.keys(segmentSummary).map((segment) => (
              <tr key={segment}>
                <td><strong>{segment}</strong></td>
                <td>{segmentSummary[segment].count}</td>
                <td>{segmentSummary[segment].avgRecency}</td>
                <td>{segmentSummary[segment].avgFrequency}</td>
                <td>${segmentSummary[segment].totalMonetary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* YOUR EXISTING DETAILED CUSTOMER LIST - COMPLETELY UNCHANGED */}
      <h3>Customer Details</h3>
      <div style={{ maxHeight: "400px", overflowY: "auto" }}>
        <table className="ml-table">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Recency (days)</th>
              <th>Frequency</th>
              <th>Monetary ($)</th>
              <th>Segment</th>
            </tr>
          </thead>
          <tbody>
            {data.map((cust, index) => (
              <tr key={cust["Customer ID"] || index}>
                <td>{cust["Customer ID"]}</td>
                <td>{cust.Recency?.toFixed(0) || 0}</td>
                <td>{cust.Frequency || 0}</td>
                <td>${cust.Monetary?.toFixed(2) || "0.00"}</td>
                <td>
                  <span
                    style={{
                      padding: "5px 10px",
                      borderRadius: "5px",
                      backgroundColor:
                        cust.Segment === "Top Value"
                          ? "#4CAF50"
                          : cust.Segment === "High Value"
                          ? "#8BC34A"
                          : cust.Segment === "Medium Value"
                          ? "#FFC107"
                          : "#F44336",
                      color: "white",
                      fontWeight: "bold",
                    }}
                  >
                    {cust.Segment}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerSegmentation;