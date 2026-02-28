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
  alpha,
  Container,
  Button,
  Divider,
  Fade,
  Zoom,
  Grow
} from "@mui/material";
import {
  TrendingDown,
  TrendingUp,
  People,
  PersonOff,
  Warning,
  Insights,
  AttachMoney,
  Speed,
  CheckCircle,
  Info,
  Download,
  Timeline,
  HelpOutline,
  CrisisAlert,
  Error as ErrorIcon,
  Analytics,
  Assessment,
  WarningAmber,
  EmojiEvents,
  BusinessCenter,
  CalendarToday,
  ArrowForward,
  Circle
} from "@mui/icons-material";

const ChurnAnalysis = ({ datasetId }) => {
  const [churn, setChurn] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const theme = useTheme();

  useEffect(() => {
    if (!datasetId) return;
    fetchChurnData();
  }, [datasetId]);

  const fetchChurnData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/analysis/churn",
        { 
          params: { dataset_id: datasetId },
          timeout: 30000
        }
      );
      setChurn(res.data);
    } catch (err) {
      console.error("Churn Analysis Error:", err);
      setError(err.response?.data?.message || "Failed to fetch churn analysis. Please try again.");
      setChurn(null);
    } finally {
      setLoading(false);
    }
  };

  const getRiskLevel = (rate) => {
    if (rate === undefined || rate === null) return { label: 'Unknown', color: 'default', severity: 0 };
    if (rate < 0.05) return { label: 'Low', color: 'success', severity: 1 };
    if (rate < 0.1) return { label: 'Medium', color: 'warning', severity: 2 };
    if (rate < 0.2) return { label: 'High', color: 'error', severity: 3 };
    return { label: 'Critical', color: 'error', severity: 4 };
  };

  const getChurnPrediction = (rate) => {
    if (rate === undefined || rate === null) return "No churn data available";
    if (rate < 0.05) return "Excellent retention rate";
    if (rate < 0.1) return "Good retention, monitor closely";
    if (rate < 0.2) return "Needs attention";
    return "Critical - Immediate action required";
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ 
          minHeight: '70vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4
        }}>
          <Box sx={{ position: 'relative' }}>
            <CircularProgress 
              size={100} 
              thickness={3}
              sx={{ 
                color: theme.palette.primary.main,
                animation: 'pulse 2s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%': { opacity: 0.6, transform: 'scale(1)' },
                  '50%': { opacity: 1, transform: 'scale(1.1)' },
                  '100%': { opacity: 0.6, transform: 'scale(1)' }
                }
              }} 
            />
            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            >
              <Analytics sx={{ fontSize: 40, color: 'primary.main', opacity: 0.8 }} />
            </Box>
          </Box>
          
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h5" fontWeight="600" gutterBottom>
              Analyzing Customer Behavior
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 400 }}>
              Processing churn patterns and calculating retention metrics
            </Typography>
          </Box>
          
          <LinearProgress 
            sx={{ 
              width: '300px', 
              height: 8, 
              borderRadius: 4,
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                background: `linear-gradient(90deg, ${theme.palette.primary.light}, ${theme.palette.primary.dark})`
              }
            }} 
          />
        </Box>
      </Container>
    );
  }

  if (!datasetId) {
    return (
      <Container maxWidth="md">
        <Fade in timeout={1000}>
          <Paper
            elevation={0}
            sx={{
              p: 6,
              textAlign: "center",
              background: `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.1)} 0%, ${alpha(theme.palette.primary.main, 0.05)} 100%)`,
              borderRadius: 4,
              border: `2px dashed ${theme.palette.primary.main}`,
              mt: 4
            }}
          >
            <Zoom in timeout={800}>
              <Box
                sx={{
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3
                }}
              >
                <Assessment sx={{ fontSize: 60, color: 'primary.main' }} />
              </Box>
            </Zoom>
            
            <Typography variant="h4" fontWeight="700" gutterBottom sx={{ color: theme.palette.primary.dark }}>
              No Dataset Selected
            </Typography>
            
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 500, mx: 'auto' }}>
              Upload a dataset with a 'Churn' column to analyze customer retention patterns and identify at-risk customers.
            </Typography>
            
            <Button
              variant="contained"
              size="large"
              startIcon={<ArrowForward />}
              sx={{
                borderRadius: 3,
                px: 4,
                py: 1.5,
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                boxShadow: `0 8px 16px ${alpha(theme.palette.primary.main, 0.3)}`,
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: `0 12px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
                }
              }}
            >
              Upload Dataset
            </Button>
          </Paper>
        </Fade>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md">
        <Fade in timeout={500}>
          <Alert 
            severity="error" 
            sx={{ 
              mt: 4,
              borderRadius: 3,
              border: `1px solid ${alpha(theme.palette.error.main, 0.2)}`,
              bgcolor: alpha(theme.palette.error.main, 0.05),
              '& .MuiAlert-icon': { 
                fontSize: 28,
                color: theme.palette.error.main 
              }
            }}
            action={
              <Button 
                variant="contained"
                color="error"
                size="small"
                onClick={fetchChurnData}
                sx={{ 
                  borderRadius: 2,
                  boxShadow: 'none',
                  '&:hover': { boxShadow: 'none' }
                }}
              >
                Retry Analysis
              </Button>
            }
          >
            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
              Analysis Failed
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {error}
            </Typography>
          </Alert>
        </Fade>
      </Container>
    );
  }

  if (!churn || churn.churn_rate === undefined) {
    return (
      <Container maxWidth="md">
        <Paper 
          elevation={0} 
          sx={{ 
            p: 6, 
            textAlign: 'center',
            borderRadius: 4,
            mt: 4,
            bgcolor: alpha(theme.palette.warning.main, 0.05),
            border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`
          }}
        >
          <Box
            sx={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              bgcolor: alpha(theme.palette.warning.main, 0.1),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 3
            }}
          >
            <WarningAmber sx={{ fontSize: 50, color: 'warning.main' }} />
          </Box>
          
          <Typography variant="h5" fontWeight="600" gutterBottom color="warning.dark">
            Incomplete Data Structure
          </Typography>
          
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            The dataset requires a "Churn" column with binary values (0/1) to perform churn analysis.
          </Typography>
          
          <Chip 
            icon={<Info />}
            label="Required Format: Binary (0 = Active, 1 = Churned)"
            variant="outlined"
            color="warning"
            sx={{ borderRadius: 2 }}
          />
        </Paper>
      </Container>
    );
  }

  const churnRate = churn.churn_rate;
  const riskLevel = getRiskLevel(churnRate);
  const retentionRate = 1 - churnRate;
  const annualChurn = churnRate * 12 * 100;
  const customerLifetime = churnRate > 0 ? (1 / churnRate).toFixed(1) : 'N/A';
  const benchmarkComparison = [
    { 
      industry: 'SaaS (Good)', 
      rate: 0.05, 
      color: 'success',
      description: 'Industry benchmark for healthy SaaS companies'
    },
    { 
      industry: 'E-commerce (Avg)', 
      rate: 0.08, 
      color: 'warning',
      description: 'Average churn rate for e-commerce platforms'
    },
    { 
      industry: 'Telecom (High)', 
      rate: 0.15, 
      color: 'error',
      description: 'Typical churn rate in telecommunications'
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header Section */}
      <Fade in timeout={500}>
        <Box sx={{ mb: 5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Timeline sx={{ fontSize: 28, color: 'primary.main' }} />
              </Box>
              <Box>
                <Typography variant="h4" fontWeight="700" gutterBottom sx={{ lineHeight: 1.2 }}>
                  Churn Analysis Dashboard
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Real-time customer retention metrics and risk assessment
                </Typography>
              </Box>
            </Box>
            <Chip
              icon={<CalendarToday />}
              label={new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              variant="outlined"
              sx={{ borderRadius: 2 }}
            />
          </Box>
          <Divider sx={{ opacity: 0.5 }} />
        </Box>
      </Fade>

      {/* Main Churn Rate Card */}
      <Grow in timeout={600}>
        <Card 
          elevation={0}
          sx={{ 
            mb: 5,
            borderRadius: 4,
            border: `1px solid ${alpha(theme.palette[riskLevel.color].main, 0.2)}`,
            background: `linear-gradient(135deg, ${alpha(theme.palette[riskLevel.color].main, 0.02)} 0%, ${alpha(theme.palette.background.paper, 1)} 100%)`,
            overflow: 'visible'
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Grid container spacing={4} alignItems="center">
              {/* Left side - Big churn rate display */}
              <Grid item xs={12} md={5}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                    <Box
                      sx={{
                        width: 260,
                        height: 260,
                        borderRadius: '50%',
                        background: `conic-gradient(${theme.palette[riskLevel.color].main} ${churnRate * 360}deg, ${alpha(theme.palette.grey[300], 0.3)} 0deg)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          width: '80%',
                          height: '80%',
                          borderRadius: '50%',
                          bgcolor: 'background.paper',
                          boxShadow: `0 10px 30px ${alpha(theme.palette[riskLevel.color].main, 0.2)}`
                        }
                      }}
                    >
                      <Box sx={{ position: 'relative', textAlign: 'center', zIndex: 2 }}>
                        <Typography variant="h2" fontWeight="800" sx={{ 
                          fontSize: { xs: '3.5rem', md: '4rem' },
                          lineHeight: 1,
                          color: theme.palette[riskLevel.color].main
                        }}>
                          {(churnRate * 100).toFixed(1)}%
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          Current Churn Rate
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                    <Chip 
                      icon={<CrisisAlert />}
                      label={`${riskLevel.label} RISK LEVEL`}
                      color={riskLevel.color}
                      sx={{ 
                        fontWeight: 600,
                        px: 2,
                        height: 36,
                        '& .MuiChip-icon': { fontSize: 18 }
                      }}
                    />
                    <Chip 
                      icon={<Info />}
                      label={getChurnPrediction(churnRate)}
                      variant="outlined"
                      sx={{ height: 36 }}
                    />
                  </Box>
                </Box>
              </Grid>
              
              {/* Right side - Metrics Grid */}
              <Grid item xs={12} md={7}>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: 3,
                        bgcolor: alpha(theme.palette.success.main, 0.05),
                        border: `1px solid ${alpha(theme.palette.success.main, 0.1)}`,
                        transition: 'transform 0.2s',
                        '&:hover': { transform: 'translateY(-4px)' }
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <People sx={{ fontSize: 20, color: 'success.main' }} />
                        <Typography variant="caption" color="success.main" fontWeight="600">
                          RETENTION RATE
                        </Typography>
                      </Box>
                      <Typography variant="h3" fontWeight="700" color="success.main" sx={{ mb: 0.5 }}>
                        {(retentionRate * 100).toFixed(1)}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Customers retained this period
                      </Typography>
                    </Paper>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: 3,
                        bgcolor: alpha(theme.palette.error.main, 0.05),
                        border: `1px solid ${alpha(theme.palette.error.main, 0.1)}`,
                        transition: 'transform 0.2s',
                        '&:hover': { transform: 'translateY(-4px)' }
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <PersonOff sx={{ fontSize: 20, color: 'error.main' }} />
                        <Typography variant="caption" color="error.main" fontWeight="600">
                          CHURN RATE
                        </Typography>
                      </Box>
                      <Typography variant="h3" fontWeight="700" color="error.main" sx={{ mb: 0.5 }}>
                        {(churnRate * 100).toFixed(1)}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Customers lost this period
                      </Typography>
                    </Paper>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: 3,
                        bgcolor: alpha(theme.palette.info.main, 0.05),
                        border: `1px solid ${alpha(theme.palette.info.main, 0.1)}`,
                        transition: 'transform 0.2s',
                        '&:hover': { transform: 'translateY(-4px)' }
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Timeline sx={{ fontSize: 20, color: 'info.main' }} />
                        <Typography variant="caption" color="info.main" fontWeight="600">
                          ANNUAL PROJECTION
                        </Typography>
                      </Box>
                      <Typography variant="h3" fontWeight="700" color="info.main" sx={{ mb: 0.5 }}>
                        {annualChurn.toFixed(1)}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Expected yearly churn rate
                      </Typography>
                    </Paper>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: 3,
                        bgcolor: alpha(theme.palette.warning.main, 0.05),
                        border: `1px solid ${alpha(theme.palette.warning.main, 0.1)}`,
                        transition: 'transform 0.2s',
                        '&:hover': { transform: 'translateY(-4px)' }
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <BusinessCenter sx={{ fontSize: 20, color: 'warning.main' }} />
                        <Typography variant="caption" color="warning.main" fontWeight="600">
                          LIFETIME VALUE
                        </Typography>
                      </Box>
                      <Typography variant="h3" fontWeight="700" color="warning.main" sx={{ mb: 0.5 }}>
                        {customerLifetime}m
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Average customer lifespan
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grow>

      {/* Insights and Benchmarks Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Key Insights */}
        <Grid item xs={12} md={6}>
          <Fade in timeout={700}>
            <Card 
              elevation={0}
              sx={{ 
                borderRadius: 3,
                height: '100%',
                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                transition: 'box-shadow 0.3s',
                '&:hover': { boxShadow: `0 8px 24px ${alpha(theme.palette.common.black, 0.05)}` }
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.info.main, 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Insights sx={{ fontSize: 24, color: 'info.main' }} />
                  </Box>
                  <Typography variant="h6" fontWeight="600">
                    Key Insights
                  </Typography>
                </Box>
                
                <Stack spacing={2}>
                  <Paper 
                    variant="outlined" 
                    sx={{ 
                      p: 2.5, 
                      borderRadius: 2,
                      border: 'none',
                      bgcolor: alpha(theme.palette.info.main, 0.02),
                      borderLeft: `4px solid ${theme.palette.info.main}`
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <Box sx={{ 
                        width: 32, 
                        height: 32, 
                        borderRadius: 1.5,
                        bgcolor: alpha(theme.palette.info.main, 0.1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Info sx={{ fontSize: 18, color: 'info.main' }} />
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                          Churn Rate Interpretation
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          With a churn rate of {(churnRate * 100).toFixed(1)}%, approximately {(churnRate * 100).toFixed(1)} out of every 100 customers leave each month. 
                          This translates to losing {Math.round(churnRate * 1000)} out of every 1,000 customers.
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>

                  <Paper 
                    variant="outlined" 
                    sx={{ 
                      p: 2.5, 
                      borderRadius: 2,
                      border: 'none',
                      bgcolor: alpha(theme.palette.warning.main, 0.02),
                      borderLeft: `4px solid ${theme.palette.warning.main}`
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <Box sx={{ 
                        width: 32, 
                        height: 32, 
                        borderRadius: 1.5,
                        bgcolor: alpha(theme.palette.warning.main, 0.1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <WarningAmber sx={{ fontSize: 18, color: 'warning.main' }} />
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                          Business Impact Analysis
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          At this rate, your customer lifetime value is reduced by {((1 - retentionRate) * 100).toFixed(1)}% monthly. 
                          Focus on retention to improve long-term revenue stability.
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </Stack>
              </CardContent>
            </Card>
          </Fade>
        </Grid>

        {/* Industry Benchmarks */}
        <Grid item xs={12} md={6}>
          <Fade in timeout={800}>
            <Card 
              elevation={0}
              sx={{ 
                borderRadius: 3,
                height: '100%',
                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                transition: 'box-shadow 0.3s',
                '&:hover': { boxShadow: `0 8px 24px ${alpha(theme.palette.common.black, 0.05)}` }
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Assessment sx={{ fontSize: 24, color: 'primary.main' }} />
                  </Box>
                  <Typography variant="h6" fontWeight="600">
                    Industry Benchmarks
                  </Typography>
                </Box>
                
                <Stack spacing={2}>
                  {benchmarkComparison.map((item, index) => {
                    const difference = ((churnRate - item.rate) * 100).toFixed(1);
                    const isWorse = difference > 0;
                    return (
                      <Paper 
                        key={index}
                        variant="outlined" 
                        sx={{ 
                          p: 2, 
                          borderRadius: 2,
                          border: `1px solid ${alpha(theme.palette[item.color].main, 0.2)}`,
                          bgcolor: alpha(theme.palette[item.color].main, 0.02),
                          transition: 'transform 0.2s',
                          '&:hover': { transform: 'translateX(4px)' }
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="subtitle2" fontWeight="600">
                            {item.industry}
                          </Typography>
                          {isWorse ? (
                            <Chip 
                              label={`${difference}% Higher`}
                              size="small"
                              color="error"
                              variant="outlined"
                              sx={{ height: 24 }}
                            />
                          ) : difference < 0 && (
                            <Chip 
                              label={`${Math.abs(difference)}% Lower`}
                              size="small"
                              color="success"
                              variant="outlined"
                              sx={{ height: 24 }}
                            />
                          )}
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                          <Typography variant="h5" fontWeight="700" color={`${item.color}.main`}>
                            {(item.rate * 100).toFixed(1)}%
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {item.description}
                          </Typography>
                        </Box>
                      </Paper>
                    );
                  })}
                  
                  <Paper 
                    variant="outlined" 
                    sx={{ 
                      p: 2, 
                      borderRadius: 2,
                      border: `2px solid ${theme.palette[riskLevel.color].main}`,
                      bgcolor: alpha(theme.palette[riskLevel.color].main, 0.05),
                      mt: 1
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                          Your Current Rate
                        </Typography>
                        <Typography variant="h4" fontWeight="700" color={`${riskLevel.color}.main`}>
                          {(churnRate * 100).toFixed(1)}%
                        </Typography>
                      </Box>
                      <Chip 
                        label={riskLevel.label}
                        color={riskLevel.color}
                        sx={{ fontWeight: 600 }}
                      />
                    </Box>
                  </Paper>
                </Stack>
              </CardContent>
            </Card>
          </Fade>
        </Grid>
      </Grid>

      {/* Recommended Actions */}
      <Fade in timeout={900}>
        <Card 
          elevation={0}
          sx={{ 
            borderRadius: 3,
            border: `1px solid ${alpha(theme.palette[riskLevel.color].main, 0.2)}`,
            bgcolor: alpha(theme.palette[riskLevel.color].main, 0.02)
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette[riskLevel.color].main, 0.1),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <CrisisAlert sx={{ fontSize: 24, color: `${riskLevel.color}.main` }} />
              </Box>
              <Typography variant="h6" fontWeight="600" color={`${riskLevel.color}.main`}>
                Recommended Actions
              </Typography>
            </Box>
            
            <Grid container spacing={2}>
              {[
                {
                  title: "Customer Outreach",
                  priority: riskLevel.severity >= 3 ? "Critical" : "High",
                  deadline: riskLevel.severity >= 3 ? "Next 48 hours" : "This week",
                  action: "Contact high-risk customers with personalized offers",
                  icon: <People />,
                  metrics: "Target top 20% at-risk"
                },
                {
                  title: "Root Cause Analysis",
                  priority: "High",
                  deadline: "This week",
                  action: "Analyze churn patterns and exit survey data",
                  icon: <Analytics />,
                  metrics: "Identify top 3 reasons"
                },
                {
                  title: "Retention Program",
                  priority: riskLevel.severity >= 2 ? "Critical" : "Medium",
                  deadline: riskLevel.severity >= 2 ? "Next 7 days" : "Next 14 days",
                  action: "Implement loyalty program and incentives",
                  icon: <EmojiEvents />,
                  metrics: "Target 15% reduction"
                }
              ].map((action, index) => (
                <Grid item xs={12} md={4} key={index}>
                  <Paper 
                    variant="outlined" 
                    sx={{ 
                      p: 2.5,
                      height: '100%',
                      borderRadius: 2,
                      border: `1px solid ${alpha(theme.palette[riskLevel.color].main, 0.2)}`,
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: `0 8px 16px ${alpha(theme.palette[riskLevel.color].main, 0.1)}`
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <Box sx={{ 
                        width: 32, 
                        height: 32, 
                        borderRadius: 1.5,
                        bgcolor: alpha(theme.palette[riskLevel.color].main, 0.1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {action.icon}
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="600">
                          {action.title}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Circle sx={{ fontSize: 6, color: `${riskLevel.color}.main` }} />
                          <Typography variant="caption" color={`${riskLevel.color}.main`} fontWeight="500">
                            {action.priority}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                    
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {action.action}
                    </Typography>
                    
                    <Divider sx={{ my: 1.5 }} />
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Chip 
                        label={action.deadline}
                        size="small"
                        variant="outlined"
                        sx={{ height: 24 }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {action.metrics}
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </Fade>
    </Container>
  );
};

export default ChurnAnalysis;