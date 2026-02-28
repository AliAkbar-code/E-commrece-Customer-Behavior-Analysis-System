import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Alert,
  LinearProgress,
  Paper,
  Chip,
  Stack,
  useTheme,
  alpha
} from "@mui/material";
import {
  Payment,
  CreditCard,
  AccountBalance,
  Wallet,
  AttachMoney,
  TrendingUp,
  ShowChart,
  PieChart,
  BarChart,
  DonutLarge,
  CompareArrows,
  MoneyOff,
  Receipt,
  Calculate,
  Numbers
} from "@mui/icons-material";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from "chart.js";

// Register ChartJS components
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const PaymentAnalysis = ({ datasetId }) => {
  const [payments, setPayments] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [analysis, setAnalysis] = useState({
    totalTransactions: 0,
    averagePerMethod: 0,
    topMethod: null,
    topMethodCount: 0
  });
  const theme = useTheme();

  useEffect(() => {
    if (!datasetId) return;

    const fetchPayments = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          "http://127.0.0.1:8000/api/analysis/payment_analysis",
          { 
            params: { dataset_id: datasetId },
            timeout: 30000
          }
        );
        const data = res.data;
        setPayments(data);
        
        // Calculate derived statistics
        if (data && Object.keys(data).length > 0) {
          const methods = Object.keys(data);
          const counts = Object.values(data);
          const total = counts.reduce((sum, count) => sum + count, 0);
          const maxCount = Math.max(...counts);
          const topMethodIndex = counts.indexOf(maxCount);
          
          setAnalysis({
            totalTransactions: total,
            averagePerMethod: total / methods.length,
            topMethod: methods[topMethodIndex],
            topMethodCount: maxCount,
            percentage: ((maxCount / total) * 100).toFixed(1)
          });
        }
      } catch (err) {
        console.error("Payment Analysis Error:", err);
        setError(err.response?.data?.message || "Failed to fetch payment analysis. Please try again.");
        setPayments(null);
        setAnalysis({
          totalTransactions: 0,
          averagePerMethod: 0,
          topMethod: null,
          topMethodCount: 0,
          percentage: 0
        });
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [datasetId]);

  const getPaymentIcon = (method) => {
    if (!method) return <Payment />;
    
    const methodLower = method.toLowerCase();
    if (methodLower.includes('card') || methodLower.includes('credit') || 
        methodLower.includes('visa') || methodLower.includes('mastercard') ||
        methodLower.includes('debit')) {
      return <CreditCard />;
    }
    if (methodLower.includes('bank') || methodLower.includes('transfer') || 
        methodLower.includes('ach') || methodLower.includes('wire')) {
      return <AccountBalance />;
    }
    if (methodLower.includes('cash')) {
      return <AttachMoney />;
    }
    if (methodLower.includes('wallet') || methodLower.includes('paypal') || 
        methodLower.includes('digital') || methodLower.includes('mobile') ||
        methodLower.includes('google pay') || methodLower.includes('apple pay')) {
      return <Wallet />;
    }
    if (methodLower.includes('check') || methodLower.includes('cheque')) {
      return <Receipt />;
    }
    return <Payment />;
  };

  const getPaymentColor = (method, index) => {
    const colors = [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.success.main,
      theme.palette.warning.main,
      theme.palette.info.main,
      theme.palette.error.main,
      theme.palette.grey[600],
    ];
    return colors[index % colors.length];
  };

  // Prepare data for payment method chart
  const getPaymentChartData = () => {
    if (!payments || Object.keys(payments).length === 0) {
      return {
        labels: ['No Payment Data'],
        datasets: [{
          data: [1],
          backgroundColor: [theme.palette.grey[300]],
          borderColor: theme.palette.background.paper,
          borderWidth: 2,
        }]
      };
    }

    const methods = Object.keys(payments);
    const counts = Object.values(payments);
    const total = counts.reduce((sum, count) => sum + count, 0);
    const percentages = counts.map(count => ((count / total) * 100).toFixed(1));

    return {
      labels: methods.map((method, idx) => `${method} (${percentages[idx]}%)`),
      datasets: [
        {
          data: counts,
          backgroundColor: methods.map((method, idx) => getPaymentColor(method, idx)),
          borderColor: theme.palette.background.paper,
          borderWidth: 2,
          hoverOffset: 15,
          hoverBorderColor: theme.palette.primary.light,
        }
      ]
    };
  };

  // Prepare data for bar chart
  const getBarChartData = () => {
    if (!payments || Object.keys(payments).length === 0) {
      return {
        labels: ['No Data'],
        datasets: [{
          label: 'No Transactions',
          data: [0],
          backgroundColor: theme.palette.grey[300],
          borderColor: theme.palette.grey[400],
          borderWidth: 1,
          borderRadius: 6,
        }]
      };
    }

    const methods = Object.keys(payments);
    const counts = Object.values(payments);

    return {
      labels: methods,
      datasets: [
        {
          label: 'Number of Transactions',
          data: counts,
          backgroundColor: methods.map((method, idx) => getPaymentColor(method, idx)),
          borderColor: methods.map((method, idx) => getPaymentColor(method, idx)),
          borderWidth: 1,
          borderRadius: 6,
        }
      ]
    };
  };

  const formatNumber = (num) => {
    if (num === undefined || num === null) return 'N/A';
    return num.toLocaleString();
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
      <Box sx={{ width: '100%', p: 4, textAlign: 'center' }}>
        <CircularProgress 
          size={60} 
          thickness={4} 
          sx={{ 
            mb: 2,
            color: 'primary.main' 
          }} 
        />
        <Typography variant="h6" color="text.secondary">
          Analyzing Payment Methods...
        </Typography>
        <LinearProgress sx={{ mt: 2, height: 6, borderRadius: 3 }} />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert 
        severity="error" 
        sx={{ 
          m: 2,
          '& .MuiAlert-icon': { fontSize: 30 }
        }}
        action={
          <Chip 
            label="Retry" 
            onClick={() => window.location.reload()}
            color="error"
            variant="outlined"
            size="small"
          />
        }
      >
        <Typography variant="subtitle1" fontWeight="bold">
          Payment Analysis Error
        </Typography>
        {error}
      </Alert>
    );
  }

  if (!payments || Object.keys(payments).length === 0) {
    return (
      <Paper elevation={0} sx={{ p: 4, textAlign: 'center' }}>
        <MoneyOff sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No Payment Data Available
        </Typography>
        <Typography variant="body2" color="text.secondary">
          The dataset does not contain a "Payment Method" column or all values are empty.
        </Typography>
      </Paper>
    );
  }

  const paymentChartData = getPaymentChartData();
  const barChartData = getBarChartData();

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Payment Method Analysis
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Distribution of payment methods used in transactions
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Summary Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2} sx={{ 
            height: '100%', 
            borderRadius: 2,
            borderLeft: `4px solid ${theme.palette.primary.main}`
          }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box sx={{ 
                  bgcolor: 'primary.light', 
                  width: 40, 
                  height: 40, 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mr: 2
                }}>
                  <Numbers sx={{ fontSize: 20, color: 'primary.main' }} />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Transactions
                </Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold">
                {formatNumber(analysis.totalTransactions)}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Across all payment methods
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2} sx={{ 
            height: '100%', 
            borderRadius: 2,
            borderLeft: `4px solid ${theme.palette.success.main}`
          }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box sx={{ 
                  bgcolor: 'success.light', 
                  width: 40, 
                  height: 40, 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mr: 2
                }}>
                  <Calculate sx={{ fontSize: 20, color: 'success.main' }} />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Avg. per Method
                </Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold" color="success.main">
                {formatNumber(Math.round(analysis.averagePerMethod))}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Average transactions per method
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2} sx={{ 
            height: '100%', 
            borderRadius: 2,
            borderLeft: `4px solid ${theme.palette.warning.main}`
          }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box sx={{ 
                  bgcolor: 'warning.light', 
                  width: 40, 
                  height: 40, 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mr: 2
                }}>
                  <DonutLarge sx={{ fontSize: 20, color: 'warning.main' }} />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Unique Methods
                </Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold" color="warning.main">
                {payments ? Object.keys(payments).length : 0}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Different payment types
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2} sx={{ 
            height: '100%', 
            borderRadius: 2,
            borderLeft: `4px solid ${theme.palette.info.main}`
          }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box sx={{ 
                  bgcolor: 'info.light', 
                  width: 40, 
                  height: 40, 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mr: 2
                }}>
                  <TrendingUp sx={{ fontSize: 20, color: 'info.main' }} />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Top Method
                </Typography>
              </Box>
              {analysis.topMethod ? (
                <>
                  <Typography variant="h5" fontWeight="bold" color="info.main" noWrap>
                    {analysis.topMethod}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {analysis.topMethodCount.toLocaleString()} transactions ({analysis.percentage}%)
                  </Typography>
                </>
              ) : (
                <Typography variant="body1" color="text.secondary">
                  N/A
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Pie Chart */}
        <Grid item xs={12} md={6}>
          <Card elevation={2} sx={{ borderRadius: 2, height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <PieChart sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" fontWeight="bold">
                  Payment Method Distribution
                </Typography>
              </Box>
              
              <Box sx={{ height: 300, position: 'relative' }}>
                <Doughnut 
                  data={paymentChartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'right',
                        labels: {
                          padding: 15,
                          usePointStyle: true,
                          font: {
                            size: 11
                          }
                        }
                      },
                      tooltip: {
                        callbacks: {
                          label: (context) => {
                            const label = context.label || '';
                            const value = context.raw || 0;
                            const percentage = ((value / analysis.totalTransactions) * 100).toFixed(1);
                            return `${label.split(' (')[0]}: ${value.toLocaleString()} (${percentage}%)`;
                          }
                        }
                      }
                    },
                    cutout: '55%',
                  }}
                />
                {analysis.totalTransactions > 0 && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      textAlign: 'center',
                      pointerEvents: 'none'
                    }}
                  >
                    <Typography variant="h4" fontWeight="bold">
                      {analysis.totalTransactions.toLocaleString()}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Total
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Bar Chart */}
        <Grid item xs={12} md={6}>
          <Card elevation={2} sx={{ borderRadius: 2, height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <BarChart sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" fontWeight="bold">
                  Transaction Count by Method
                </Typography>
              </Box>
              <Box sx={{ height: 300 }}>
                <Bar 
                  data={barChartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { display: false },
                      tooltip: {
                        callbacks: {
                          label: (context) => `${context.raw.toLocaleString()} transactions`
                        }
                      }
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                        title: {
                          display: true,
                          text: 'Number of Transactions'
                        },
                        ticks: {
                          callback: (value) => value.toLocaleString()
                        }
                      },
                      x: {
                        ticks: {
                          maxRotation: 45,
                          minRotation: 45
                        }
                      }
                    }
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Payment Method Details */}
        <Grid item xs={12}>
          <Card elevation={2} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <CompareArrows sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" fontWeight="bold">
                  Payment Method Details
                </Typography>
              </Box>
              
              {payments && Object.keys(payments).length > 0 ? (
                <Grid container spacing={2}>
                  {Object.entries(payments)
                    .sort(([,a], [,b]) => b - a)
                    .map(([method, count], index) => {
                      const percentage = ((count / analysis.totalTransactions) * 100).toFixed(1);
                      return (
                        <Grid item xs={12} sm={6} md={4} key={method}>
                          <Paper 
                            variant="outlined" 
                            sx={{ 
                              p: 2, 
                              height: '100%',
                              borderRadius: 2,
                              borderLeft: `4px solid ${getPaymentColor(method, index)}`,
                              '&:hover': { 
                                boxShadow: 1,
                                bgcolor: alpha(getPaymentColor(method, index), 0.05)
                              }
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                              <Chip 
                                icon={getPaymentIcon(method)} 
                                label={method}
                                size="small"
                                sx={{ 
                                  mr: 1,
                                  bgcolor: alpha(getPaymentColor(method, index), 0.1),
                                  borderColor: alpha(getPaymentColor(method, index), 0.3)
                                }}
                                variant="outlined"
                              />
                              <Chip 
                                label={`#${index + 1}`}
                                size="small"
                                color="primary"
                                sx={{ fontWeight: 'bold' }}
                              />
                            </Box>
                            
                            <Typography variant="h4" fontWeight="bold" sx={{ mt: 1 }}>
                              {count.toLocaleString()}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Transactions
                            </Typography>
                            
                            <Box sx={{ mt: 1, display: 'flex', alignItems: 'center' }}>
                              <Box sx={{ flexGrow: 1 }}>
                                <Typography variant="caption" color="text.secondary">
                                  {percentage}% of total
                                </Typography>
                              </Box>
                              <Typography variant="caption" fontWeight="bold" color="primary">
                                Rank {index + 1}
                              </Typography>
                            </Box>
                          </Paper>
                        </Grid>
                      );
                    })}
                </Grid>
              ) : (
                <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
                  <MoneyOff sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="body1" color="text.secondary">
                    No payment method data available
                  </Typography>
                </Paper>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Insights Card */}
        <Grid item xs={12}>
          <Card elevation={2} sx={{ 
            borderRadius: 2,
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.background.paper, 1)} 100%)`
          }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <ShowChart sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" fontWeight="bold">
                  Insights & Recommendations
                </Typography>
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      Most Popular Method
                    </Typography>
                    <Typography variant="body1">
                      {analysis.topMethod ? (
                        <>
                          <strong>{analysis.topMethod}</strong> is the most popular payment method, 
                          accounting for <strong>{analysis.percentage}%</strong> of all transactions.
                        </>
                      ) : (
                        "No payment method data available for analysis."
                      )}
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      Method Diversity
                    </Typography>
                    <Typography variant="body1">
                      {payments ? (
                        <>
                          Customers use <strong>{Object.keys(payments).length}</strong> different payment methods, 
                          indicating {Object.keys(payments).length > 5 ? 'good' : 'limited'} payment flexibility.
                        </>
                      ) : (
                        "Cannot determine payment method diversity."
                      )}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PaymentAnalysis;