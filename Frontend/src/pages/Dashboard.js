import React from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/dashboard.css";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title" style={{textAlign:"center"}}>📊 Analysis Dashboard</h1>
           {/* <Link to="/upload" className="upload-btn">
          <span>↑</span>
          Upload Dataset
        </Link> */}
      <div className="dashboard-grid">
        <div
          className="dashboard-card"
          onClick={() => navigate("/analysis/ml")}
        >
          <h3>ML Insights</h3>
          <p>Segmentation, prediction & patterns</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/analysis/basic")}
        >
          <h3>Basic Summary</h3>
          <p>Customers, orders & revenue</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/analysis/product")}
        >
          <h3>Product Analysis</h3>
          <p>Top products & categories</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/analysis/customer")}
        >
          <h3>Customer Behavior</h3>
          <p>Customer buying patterns</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/analysis/rfm")}
        >
          <h3>RFM Analysis</h3>
          <p>Customer segmentation</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/analysis/revenue")}
        >
          <h3>Revenue Analysis</h3>
          <p>Sales trends & growth</p>
        </div>

        {/* 🔥 NEW: Demographics */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/analysis/demographics")}
        >
          <h3>Demographics</h3>
          <p>Age & gender distribution</p>
        </div>

        {/* 🔥 NEW: Payment Analysis */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/analysis/payment")}
        >
          <h3>Payment Analysis</h3>
          <p>Payment method usage</p>
        </div>

        {/* 🔥 NEW: Churn Analysis */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/analysis/churn")}
        >
          <h3>Churn Analysis</h3>
          <p>Customer churn rate</p>
        </div>
        {/* 🤖 ML Analysis */}
      </div>
    </div>
  );
};

export default Dashboard;
