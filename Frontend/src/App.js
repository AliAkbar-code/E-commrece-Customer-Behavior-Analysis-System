import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UploadPage from "./pages/UploadPage";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Footer from "./components/footer"; // ✅ Import Footer

// Analysis pages
import BasicAnalysis from "./components/analysis/BasicAnalysis";
import ProductAnalysis from "./components/analysis/ProductAnalysis";
import CustomerAnalysis from "./components/analysis/CustomerAnalysis";
import RFMAnalysis from "./components/analysis/RFMAnalysis";
import RevenueAnalysis from "./components/analysis/RevenueAnalysis";

// ✅ NEW analysis components
import Demographics from "./components/analysis/Demographics";
import PaymentAnalysis from "./components/analysis/PaymentAnalysis";
import ChurnAnalysis from "./components/analysis/ChurnAnalysis";
import MLAnalysis from "./pages/MLAnalysis";

function App() {
  const [datasetId, setDatasetId] = useState(null);

  return (
    <Router>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh", // ✅ Full viewport height
      }}>
        <Navbar />
        
        {/* Main Content - grows to fill space */}
        <div style={{
          flex: "1 0 auto", // ✅ This pushes footer to bottom
        }}>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/upload"
              element={<UploadPage setDatasetId={setDatasetId} />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard datasetId={datasetId} />}
            />

            {/* Analysis Routes */}
            <Route
              path="/analysis/basic"
              element={<BasicAnalysis datasetId={datasetId} />}
            />
            <Route
              path="/analysis/product"
              element={<ProductAnalysis datasetId={datasetId} />}
            />
            <Route
              path="/analysis/customer"
              element={<CustomerAnalysis datasetId={datasetId} />}
            />
            <Route
              path="/analysis/rfm"
              element={<RFMAnalysis datasetId={datasetId} />}
            />
            <Route
              path="/analysis/revenue"
              element={<RevenueAnalysis datasetId={datasetId} />}
            />

            {/* ✅ NEW ROUTES */}
            <Route
              path="/analysis/demographics"
              element={<Demographics datasetId={datasetId} />}
            />
            <Route
              path="/analysis/payment"
              element={<PaymentAnalysis datasetId={datasetId} />}
            />
            <Route
              path="/analysis/churn"
              element={<ChurnAnalysis datasetId={datasetId} />}
            />
            <Route
              path="/analysis/ml"
              element={<MLAnalysis datasetId={datasetId} />}
            />
          </Routes>
        </div>

        <Footer /> {/* ✅ Footer at bottom of every page */}
      </div>
    </Router>
  );
}

export default App;