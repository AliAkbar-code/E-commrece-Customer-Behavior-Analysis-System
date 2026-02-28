import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../Styles/rfm.css";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Chip,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { TrendingUp, TrendingDown, TrendingFlat } from "@mui/icons-material";

const RFMAnalysis = ({ datasetId }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!datasetId) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const res = await axios.get(
          "http://127.0.0.1:8000/api/analysis/rfm",
          { params: { dataset_id: datasetId } }
        );

        if (res.data && Array.isArray(res.data)) {
          setData(res.data);
        } else {
          setData([]);
          setError("Invalid data format received");
        }
      } catch (err) {
        console.error("RFM Analysis Error:", err);
        setError(err.response?.data?.message || "Failed to fetch RFM analysis");
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [datasetId]);

  const getRecencyColor = (days) => {
    if (days <= 30) return "success";
    if (days <= 90) return "warning";
    return "error";
  };

  const getRecencyLabel = (days) => {
    if (days <= 30) return "Recent";
    if (days <= 90) return "Occasional";
    return "At Risk";
  };

  const getFrequencyLabel = (count) => {
    if (count >= 10) return "VIP";
    if (count >= 5) return "Loyal";
    return "Occasional";
  };

  const getMonetaryColor = (amount) => {
    if (amount >= 1000) return "success";
    if (amount >= 500) return "warning";
    return "error";
  };

  const getMonetaryLabel = (amount) => {
    if (amount >= 1000) return "High Value";
    if (amount >= 500) return "Medium";
    return "Low";
  };

  const calculateRFMScore = (recency, frequency, monetary) => {
    let score = 0;
    
    if (recency <= 30) score += 3;
    else if (recency <= 90) score += 2;
    else score += 1;
    
    if (frequency >= 10) score += 3;
    else if (frequency >= 5) score += 2;
    else score += 1;
    
    if (monetary >= 1000) score += 3;
    else if (monetary >= 500) score += 2;
    else score += 1;
    
    return score;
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
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="300px"
        sx={{
          background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
          borderRadius: 3,
          p: 4
        }}
      >
        <CircularProgress size={40} thickness={4} />
        <Typography variant="body1" sx={{ ml: 2, color: 'text.secondary', fontWeight: 500 }}>
          Analyzing customer RFM data...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert 
        severity="error" 
        sx={{ 
          mt: 2,
          borderRadius: 2,
          '& .MuiAlert-icon': { fontSize: 24 }
        }}
      >
        {error}
      </Alert>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Alert 
        severity="warning" 
        sx={{ 
          mt: 2,
          borderRadius: 2,
          '& .MuiAlert-icon': { fontSize: 24 }
        }}
      >
        No RFM data available. Please ensure your dataset contains valid purchase data.
      </Alert>
    );
  }

  return (
    <Box sx={{ mt: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h4" 
          gutterBottom 
          sx={{ 
            fontWeight: 700,
            background: 'linear-gradient(135deg, #1976d2 0%, #64b5f6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 1
          }}
        >
          RFM Customer Analysis
        </Typography>
        
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.95rem' }}>
          Recency (days since last purchase) • Frequency (total purchases) • Monetary (total spend)
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card 
            elevation={0}
            sx={{ 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}
          >
            <CardContent>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1, fontWeight: 500 }}>
                Total Customers Analyzed
              </Typography>
              <Typography variant="h3" component="div" sx={{ fontWeight: 700 }}>
                {data.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card 
            elevation={0}
            sx={{ 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
              color: 'white'
            }}
          >
            <CardContent>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1, fontWeight: 500 }}>
                Average Recency
              </Typography>
              <Typography variant="h3" component="div" sx={{ fontWeight: 700 }}>
                {Math.round(data.reduce((sum, item) => sum + item.Recency, 0) / data.length)} 
                <Typography component="span" variant="h6" sx={{ ml: 1, opacity: 0.8 }}>
                  days
                </Typography>
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card 
            elevation={0}
            sx={{ 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
              color: 'white'
            }}
          >
            <CardContent>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1, fontWeight: 500 }}>
                Total Revenue
              </Typography>
              <Typography variant="h3" component="div" sx={{ fontWeight: 700 }}>
                ${data.reduce((sum, item) => sum + item.Monetary, 0).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <TableContainer 
        component={Paper} 
        elevation={0}
        sx={{ 
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'grey.200',
          overflow: 'hidden',
          mb: 3
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8fafc' }}>
              <TableCell sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}>Customer ID</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}>Recency</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}>Frequency</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}>Tier</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}>Monetary</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}>Value Tier</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}>RFM Score</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, index) => {
              const score = calculateRFMScore(row.Recency, row.Frequency, row.Monetary);
              return (
                <TableRow 
                  key={row["Customer ID"] || index}
                  hover
                  sx={{ 
                    '&:hover': { backgroundColor: '#f8fafc' },
                    transition: 'all 0.2s ease'
                  }}
                >
                  <TableCell component="th" scope="row" sx={{ fontWeight: 500 }}>
                    {row["Customer ID"]}
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography sx={{ fontWeight: 500 }}>{row.Recency}</Typography>
                      {row.Recency <= 30 && <TrendingDown fontSize="small" sx={{ color: '#4caf50' }} />}
                      {row.Recency > 30 && row.Recency <= 90 && <TrendingFlat fontSize="small" sx={{ color: '#ff9800' }} />}
                      {row.Recency > 90 && <TrendingUp fontSize="small" sx={{ color: '#f44336' }} />}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={getRecencyLabel(row.Recency)}
                      color={getRecencyColor(row.Recency)}
                      size="small"
                      sx={{ 
                        fontWeight: 500,
                        borderRadius: 1.5,
                        '& .MuiChip-label': { px: 1.5 }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 500 }}>{row.Frequency}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={getFrequencyLabel(row.Frequency)}
                      variant="outlined"
                      size="small"
                      sx={{ 
                        borderRadius: 1.5,
                        fontWeight: 500,
                        '& .MuiChip-label': { px: 1.5 }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 500 }}>${row.Monetary.toLocaleString()}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={getMonetaryLabel(row.Monetary)}
                      color={getMonetaryColor(row.Monetary)}
                      size="small"
                      sx={{ 
                        fontWeight: 500,
                        borderRadius: 1.5,
                        '& .MuiChip-label': { px: 1.5 }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box 
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        background: score >= 8 
                          ? 'linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)'
                          : score >= 5 
                          ? 'linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)'
                          : 'linear-gradient(135deg, #f44336 0%, #ef5350 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '0.875rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                      }}
                    >
                      {score}
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Box 
        sx={{ 
          mt: 3, 
          p: 3, 
          bgcolor: '#f8fafc', 
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'grey.200'
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: 'text.primary' }}>
          RFM Analysis Legend
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
                Recency (Days since last purchase)
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#4caf50' }} />
                <Typography variant="caption" color="success.main" sx={{ fontWeight: 500 }}>Recent: ≤ 30 days</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#ff9800' }} />
                <Typography variant="caption" color="warning.main" sx={{ fontWeight: 500 }}>Occasional: 31-90 days</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#f44336' }} />
                <Typography variant="caption" color="error.main" sx={{ fontWeight: 500 }}>At Risk: &gt; 90 days</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
                Frequency (Number of purchases)
              </Typography>
              <Typography variant="caption" display="block" sx={{ fontWeight: 500 }}>
                • VIP: ≥ 10 purchases
              </Typography>
              <Typography variant="caption" display="block" sx={{ fontWeight: 500 }}>
                • Loyal: 5-9 purchases
              </Typography>
              <Typography variant="caption" display="block" sx={{ fontWeight: 500 }}>
                • Occasional: &lt; 5 purchases
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
                Monetary (Total spend)
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#4caf50' }} />
                <Typography variant="caption" color="success.main" sx={{ fontWeight: 500 }}>High Value: ≥ $1,000</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#ff9800' }} />
                <Typography variant="caption" color="warning.main" sx={{ fontWeight: 500 }}>Medium: $500-999</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#f44336' }} />
                <Typography variant="caption" color="error.main" sx={{ fontWeight: 500 }}>Low: &lt; $500</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default RFMAnalysis;