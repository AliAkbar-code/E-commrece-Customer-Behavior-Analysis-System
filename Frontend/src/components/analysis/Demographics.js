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
  useTheme,
  alpha,
  Stack,
  Container,
  Divider,
  Avatar,
  AvatarGroup,
  Fade,
  Grow,
  Zoom
} from "@mui/material";
import {
  Person,
  Female,
  Male,
  Transgender,
  CalendarToday,
  People,
  PieChart,
  Numbers,
  TrendingUp,
  Info,
  DataUsage,
  CheckCircle,
  WarningAmber,
  Analytics,
  GroupAdd,
  Timeline,
  BarChart,
  Percent,
  Celebration
} from "@mui/icons-material";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend);

const Demographics = ({ datasetId }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const theme = useTheme();

  useEffect(() => {
    if (!datasetId) return;

    const fetchDemographics = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          "http://127.0.0.1:8000/api/analysis/demographics",
          { 
            params: { dataset_id: datasetId },
            timeout: 30000
          }
        );
        setData(res.data);
      } catch (err) {
        console.error("Demographics Error:", err);
        setError(err.response?.data?.message || "Failed to fetch demographic data. Please try again.");
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDemographics();
  }, [datasetId]);

  // Prepare data for gender distribution chart
  const getGenderChartData = () => {
    if (!data?.gender_distribution || Object.keys(data.gender_distribution).length === 0) {
      return {
        labels: ['No Gender Data'],
        datasets: [{
          data: [1],
          backgroundColor: [theme.palette.grey[300]],
          borderColor: theme.palette.background.paper,
          borderWidth: 2,
        }]
      };
    }

    const genders = Object.keys(data.gender_distribution);
    const counts = Object.values(data.gender_distribution);
    const total = counts.reduce((sum, count) => sum + count, 0);
    const percentages = counts.map(count => ((count / total) * 100).toFixed(1));

    return {
      labels: genders.map((gender, idx) => `${gender} (${percentages[idx]}%)`),
      datasets: [
        {
          data: counts,
          backgroundColor: [
            theme.palette.primary.main,
            theme.palette.secondary.main,
            theme.palette.info.main,
            theme.palette.success.main,
            theme.palette.warning.main,
          ],
          borderColor: theme.palette.background.paper,
          borderWidth: 2,
          hoverOffset: 15,
        }
      ]
    };
  };

  const getGenderIcon = (gender) => {
    if (!gender) return <Person />;
    
    const genderLower = gender.toLowerCase();
    if (genderLower.includes('male') && !genderLower.includes('fe')) {
      return <Male />;
    }
    if (genderLower.includes('female') || genderLower.includes('fe')) {
      return <Female />;
    }
    if (genderLower.includes('other') || genderLower.includes('non') || genderLower.includes('trans')) {
      return <Transgender />;
    }
    return <Person />;
  };

  const getTotalGenderRecords = () => {
    if (!data?.gender_distribution) return 0;
    return Object.values(data.gender_distribution).reduce((a, b) => a + b, 0);
  };

  const getAgeInsight = () => {
    if (!data?.average_age || isNaN(data.average_age)) return null;
    
    const age = data.average_age;
    if (age < 25) return { label: 'Young', description: 'Primarily younger customer base', icon: <Celebration />, color: 'warning' };
    if (age < 40) return { label: 'Balanced', description: 'Mix of age groups', icon: <GroupAdd />, color: 'info' };
    if (age < 55) return { label: 'Mature', description: 'Established customer base', icon: <TrendingUp />, color: 'success' };
    return { label: 'Senior', description: 'Older customer demographic', icon: <Timeline />, color: 'secondary' };
  };

  const formatNumber = (num) => {
    if (num === undefined || num === null || isNaN(num)) return 'N/A';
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
      <Box sx={{ width: '100%', p: 6, textAlign: 'center' }}>
        <Zoom in timeout={500}>
          <Box>
            <Box sx={{ position: 'relative', display: 'inline-block' }}>
              <CircularProgress size={80} thickness={4} sx={{ mb: 3 }} />
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <Avatar
                  sx={{
                    width: 50,
                    height: 50,
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                  }}
                >
                  <Analytics />
                </Avatar>
              </Box>
            </Box>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Analyzing Demographic Data
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Please wait while we process your dataset...
            </Typography>
            <LinearProgress 
              sx={{ 
                maxWidth: 400, 
                mx: 'auto', 
                height: 8, 
                borderRadius: 4,
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                '& .MuiLinearProgress-bar': {
                  borderRadius: 4,
                  background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
                }
              }} 
            />
          </Box>
        </Zoom>
      </Box>
    );
  }

  if (error) {
    return (
      <Fade in timeout={500}>
        <Alert 
          severity="error" 
          sx={{ 
            m: 2,
            borderRadius: 3,
            '& .MuiAlert-icon': { fontSize: 30 }
          }}
          action={
            <Chip 
              label="Retry" 
              size="small" 
              onClick={() => window.location.reload()}
              sx={{ cursor: 'pointer' }}
            />
          }
        >
          <Typography variant="subtitle1" fontWeight="bold">
            Error Loading Data
          </Typography>
          {error}
        </Alert>
      </Fade>
    );
  }

  if (!data || (Object.keys(data).length === 0)) {
    return (
      <Fade in timeout={500}>
        <Paper 
          elevation={0} 
          sx={{ 
            p: 6, 
            textAlign: 'center',
            background: `linear-gradient(135deg, ${alpha(theme.palette.warning.light, 0.05)} 0%, ${alpha(theme.palette.error.light, 0.05)} 100%)`,
            borderRadius: 4,
          }}
        >
          <Avatar
            sx={{
              width: 80,
              height: 80,
              bgcolor: alpha(theme.palette.warning.main, 0.1),
              color: theme.palette.warning.main,
              mx: 'auto',
              mb: 2
            }}
          >
            <WarningAmber sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            No Demographic Data Available
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto' }}>
            The dataset does not contain "Gender" or "Age"/"Customer Age" columns. 
            Please ensure your data includes these fields for demographic analysis.
          </Typography>
        </Paper>
      </Fade>
    );
  }

  const genderChartData = getGenderChartData();
  const hasGenderData = data?.gender_distribution && Object.keys(data.gender_distribution).length > 0;
  const hasAgeData = data?.average_age !== undefined && !isNaN(data.average_age);
  const ageInsight = getAgeInsight();
  const totalGenderRecords = getTotalGenderRecords();

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header Section */}
      <Fade in timeout={500}>
        <Box sx={{ mb: 5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  color: theme.palette.primary.main,
                  mr: 2
                }}
              >
                <People sx={{ fontSize: 30 }} />
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  Demographic Analysis
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Customer gender and age distribution from dataset
                </Typography>
              </Box>
            </Box>
            {/* <Chip
              icon={<DataUsage />}
              label="Real-time Analysis"
              color="primary"
              variant="outlined"
              sx={{ borderRadius: 2 }}
            /> */}
          </Box>
          <Divider sx={{ mt: 2 }} />
        </Box>
      </Fade>

      <Grid container spacing={3}>
        {/* Summary Cards */}
        {hasGenderData && (
          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={500}>
              <Card 
                elevation={0}
                sx={{ 
                  height: '100%', 
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.1)} 0%, ${alpha(theme.palette.primary.main, 0.05)} 100%)`,
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 12px 24px -8px ${alpha(theme.palette.primary.main, 0.2)}`,
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                        mr: 2
                      }}
                    >
                      <People />
                    </Avatar>
                    <Typography variant="body2" color="text.secondary" fontWeight="500">
                      Gender Records
                    </Typography>
                  </Box>
                  <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                    {formatNumber(totalGenderRecords)}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircle sx={{ fontSize: 16, color: 'success.main', mr: 0.5 }} />
                    <Typography variant="caption" color="text.secondary">
                      Total with gender data
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grow>
          </Grid>
        )}

        {hasAgeData && (
          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={600}>
              <Card 
                elevation={0}
                sx={{ 
                  height: '100%', 
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${alpha(theme.palette.secondary.light, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
                  border: `1px solid ${alpha(theme.palette.secondary.main, 0.1)}`,
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 12px 24px -8px ${alpha(theme.palette.secondary.main, 0.2)}`,
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette.secondary.main, 0.1),
                        color: theme.palette.secondary.main,
                        mr: 2
                      }}
                    >
                      <CalendarToday />
                    </Avatar>
                    <Typography variant="body2" color="text.secondary" fontWeight="500">
                      Average Age
                    </Typography>
                  </Box>
                  <Typography variant="h3" fontWeight="bold" sx={{ mb: 1, color: 'secondary.main' }}>
                    {data.average_age.toFixed(1)}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="caption" color="text.secondary">
                      Years • Based on customer data
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grow>
          </Grid>
        )}

        {hasGenderData && (
          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={700}>
              <Card 
                elevation={0}
                sx={{ 
                  height: '100%', 
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${alpha(theme.palette.success.light, 0.1)} 0%, ${alpha(theme.palette.success.main, 0.05)} 100%)`,
                  border: `1px solid ${alpha(theme.palette.success.main, 0.1)}`,
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 12px 24px -8px ${alpha(theme.palette.success.main, 0.2)}`,
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette.success.main, 0.1),
                        color: theme.palette.success.main,
                        mr: 2
                      }}
                    >
                      <Numbers />
                    </Avatar>
                    <Typography variant="body2" color="text.secondary" fontWeight="500">
                      Gender Categories
                    </Typography>
                  </Box>
                  <Typography variant="h3" fontWeight="bold" sx={{ mb: 1, color: 'success.main' }}>
                    {Object.keys(data.gender_distribution).length}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="caption" color="text.secondary">
                      Unique gender values
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grow>
          </Grid>
        )}

        {hasAgeData && ageInsight && (
          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={800}>
              <Card 
                elevation={0}
                sx={{ 
                  height: '100%', 
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${alpha(theme.palette[ageInsight.color].light, 0.1)} 0%, ${alpha(theme.palette[ageInsight.color].main, 0.05)} 100%)`,
                  border: `1px solid ${alpha(theme.palette[ageInsight.color].main, 0.1)}`,
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 12px 24px -8px ${alpha(theme.palette[ageInsight.color].main, 0.2)}`,
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette[ageInsight.color].main, 0.1),
                        color: theme.palette[ageInsight.color].main,
                        mr: 2
                      }}
                    >
                      {ageInsight.icon}
                    </Avatar>
                    <Typography variant="body2" color="text.secondary" fontWeight="500">
                      Age Profile
                    </Typography>
                  </Box>
                  <Typography variant="h4" fontWeight="bold" sx={{ mb: 1, color: `${ageInsight.color}.main` }}>
                    {ageInsight.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {ageInsight.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grow>
          </Grid>
        )}

        {/* Gender Distribution Chart */}
        {hasGenderData && (
          <Grid item xs={12} md={6}>
            <Fade in timeout={900}>
              <Card 
                elevation={0}
                sx={{ 
                  borderRadius: 3, 
                  height: '100%',
                  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                  overflow: 'visible'
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar
                        sx={{
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          color: theme.palette.primary.main,
                          mr: 1.5,
                          width: 32,
                          height: 32
                        }}
                      >
                        <PieChart sx={{ fontSize: 18 }} />
                      </Avatar>
                      <Typography variant="h6" fontWeight="bold">
                        Gender Distribution
                      </Typography>
                    </Box>
                    <Chip
                      icon={<Percent />}
                      label="Percentage View"
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                  
                  <Box sx={{ height: 320, position: 'relative' }}>
                    <Doughnut 
                      data={genderChartData}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                          legend: {
                            position: 'bottom',
                            labels: {
                              padding: 20,
                              usePointStyle: true,
                              font: { size: 12, weight: '500' }
                            }
                          },
                          tooltip: {
                            backgroundColor: theme.palette.background.paper,
                            titleColor: theme.palette.text.primary,
                            bodyColor: theme.palette.text.secondary,
                            borderColor: theme.palette.divider,
                            borderWidth: 1,
                            padding: 12,
                            boxPadding: 6,
                            usePointStyle: true,
                          }
                        },
                        cutout: '65%',
                        animation: {
                          animateScale: true,
                          animateRotate: true
                        }
                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center',
                        pointerEvents: 'none',
                        bgcolor: alpha(theme.palette.background.paper, 0.8),
                        borderRadius: '50%',
                        width: 100,
                        height: 100,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        boxShadow: `0 4px 12px ${alpha(theme.palette.common.black, 0.1)}`,
                        backdropFilter: 'blur(4px)'
                      }}
                    >
                      <Typography variant="h5" fontWeight="bold" lineHeight={1.2}>
                        {totalGenderRecords.toLocaleString()}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Total
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Fade>
          </Grid>
        )}

        {/* Gender Details */}
        {hasGenderData && (
          <Grid item xs={12} md={6}>
            <Fade in timeout={1000}>
              <Card 
                elevation={0}
                sx={{ 
                  borderRadius: 3, 
                  height: '100%',
                  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                        mr: 1.5,
                        width: 32,
                        height: 32
                      }}
                    >
                      <BarChart sx={{ fontSize: 18 }} />
                    </Avatar>
                    <Typography variant="h6" fontWeight="bold">
                      Gender Breakdown
                    </Typography>
                  </Box>
                  
                  <Stack spacing={2}>
                    {Object.entries(data.gender_distribution)
                      .sort(([,a], [,b]) => b - a)
                      .map(([gender, count], index) => {
                        const percentage = ((count / totalGenderRecords) * 100).toFixed(1);
                        
                        return (
                          <Zoom in timeout={1100 + index * 100} key={gender}>
                            <Paper 
                              elevation={0}
                              sx={{ 
                                p: 2, 
                                borderRadius: 2,
                                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                                transition: 'all 0.3s',
                                '&:hover': { 
                                  transform: 'translateX(4px)',
                                  borderColor: theme.palette.primary.main,
                                  boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
                                }
                              }}
                            >
                              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                  <Avatar
                                    sx={{
                                      width: 28,
                                      height: 28,
                                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                                      color: theme.palette.primary.main,
                                      mr: 1
                                    }}
                                  >
                                    {getGenderIcon(gender)}
                                  </Avatar>
                                  <Typography variant="subtitle2" fontWeight="600">
                                    {gender}
                                  </Typography>
                                </Box>
                                <Chip 
                                  label={`#${index + 1} in Rank`}
                                  size="small"
                                  sx={{
                                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                                    color: theme.palette.primary.main,
                                    fontWeight: 600,
                                    fontSize: '0.7rem'
                                  }}
                                />
                              </Box>
                              
                              <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                                <Box>
                                  <Typography variant="h5" fontWeight="bold">
                                    {count.toLocaleString()}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    Customers
                                  </Typography>
                                </Box>
                                <Box sx={{ textAlign: 'right' }}>
                                  <Typography variant="h6" fontWeight="bold" color="primary">
                                    {percentage}%
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    of total
                                  </Typography>
                                </Box>
                              </Box>
                              
                              <LinearProgress 
                                variant="determinate" 
                                value={percentage} 
                                sx={{ 
                                  mt: 1.5, 
                                  height: 6, 
                                  borderRadius: 3,
                                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                                  '& .MuiLinearProgress-bar': {
                                    borderRadius: 3,
                                    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
                                  }
                                }} 
                              />
                            </Paper>
                          </Zoom>
                        );
                      })}
                  </Stack>
                </CardContent>
              </Card>
            </Fade>
          </Grid>
        )}

        {/* Age Analysis */}
        {hasAgeData && (
          <Grid item xs={12}>
            <Fade in timeout={1200}>
              <Card 
                elevation={0}
                sx={{ 
                  borderRadius: 3,
                  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                  overflow: 'visible'
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette.info.main, 0.1),
                        color: theme.palette.info.main,
                        mr: 1.5,
                        width: 32,
                        height: 32
                      }}
                    >
                      <Timeline sx={{ fontSize: 18 }} />
                    </Avatar>
                    <Typography variant="h6" fontWeight="bold">
                      Age Analysis
                    </Typography>
                  </Box>
                  
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                      <Paper 
                        elevation={0}
                        sx={{ 
                          p: 4, 
                          height: '100%',
                          borderRadius: 3,
                          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                          textAlign: 'center'
                        }}
                      >
                        <Avatar
                          sx={{
                            width: 80,
                            height: 80,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            color: theme.palette.primary.main,
                            mx: 'auto',
                            mb: 2
                          }}
                        >
                          <CalendarToday sx={{ fontSize: 40 }} />
                        </Avatar>
                        <Typography variant="h2" fontWeight="bold" sx={{ lineHeight: 1.2 }}>
                          {data.average_age.toFixed(1)}
                        </Typography>
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                          Average Age
                        </Typography>
                        <Chip 
                          label="Based on customer data" 
                          size="small" 
                          variant="outlined"
                          sx={{ mt: 1 }}
                        />
                      </Paper>
                    </Grid>
                    
                    <Grid item xs={12} md={8}>
                      <Paper 
                        elevation={0}
                        sx={{ 
                          p: 3, 
                          borderRadius: 3, 
                          height: '100%',
                          border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                        }}
                      >
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                          Age Insights & Recommendations
                        </Typography>
                        <Typography variant="body2" color="text.secondary" paragraph sx={{ mb: 3 }}>
                          {data.average_age < 25 ? 
                            "The average customer age indicates a younger demographic. Consider digital-first engagement strategies and trend-focused offerings." :
                            data.average_age < 40 ?
                            "A balanced age demographic suggests broad market appeal. Marketing should cater to diverse age groups and life stages." :
                            "The mature customer base indicates stability. Focus on reliability, quality, and long-term relationship building."}
                        </Typography>
                        
                        <Alert 
                          severity="info" 
                          sx={{ 
                            borderRadius: 2,
                            bgcolor: alpha(theme.palette.info.main, 0.05),
                            border: `1px solid ${alpha(theme.palette.info.main, 0.1)}`,
                            '& .MuiAlert-icon': { color: theme.palette.info.main }
                          }}
                        >
                          <Typography variant="body2">
                            <strong>Note:</strong> This analysis is based on the average age from your dataset. 
                            For more detailed age distribution analysis, ensure your dataset includes individual age values.
                          </Typography>
                        </Alert>
                      </Paper>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Fade>
          </Grid>
        )}

        {/* Data Availability Summary */}
        <Grid item xs={12}>
          <Fade in timeout={1300}>
            <Card 
              elevation={0}
              sx={{ 
                borderRadius: 3,
                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                bgcolor: alpha(theme.palette.background.default, 0.5),
                backdropFilter: 'blur(8px)'
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Avatar
                    sx={{
                      bgcolor: alpha(theme.palette.info.main, 0.1),
                      color: theme.palette.info.main,
                      mr: 1.5,
                      width: 32,
                      height: 32
                    }}
                  >
                    <Info sx={{ fontSize: 18 }} />
                  </Avatar>
                  <Typography variant="h6" fontWeight="bold">
                    Data Availability Summary
                  </Typography>
                </Box>
                
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Paper 
                      elevation={0}
                      sx={{ 
                        p: 2.5, 
                        borderRadius: 2,
                        border: `1px solid ${alpha(hasGenderData ? theme.palette.success.main : theme.palette.grey[400], 0.2)}`,
                        bgcolor: alpha(hasGenderData ? theme.palette.success.main : theme.palette.grey[400], 0.02),
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: alpha(hasGenderData ? theme.palette.success.main : theme.palette.grey[400], 0.1),
                              color: hasGenderData ? theme.palette.success.main : theme.palette.grey[400],
                              mr: 1
                            }}
                          >
                            <People sx={{ fontSize: 18 }} />
                          </Avatar>
                          <Typography variant="subtitle2" fontWeight="600">
                            Gender Data
                          </Typography>
                        </Box>
                        <Chip 
                          label={hasGenderData ? "Available" : "Not Available"} 
                          size="small"
                          color={hasGenderData ? "success" : "default"}
                          variant={hasGenderData ? "filled" : "outlined"}
                        />
                      </Box>
                      
                      {hasGenderData ? (
                        <>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            <strong>{Object.keys(data.gender_distribution).length}</strong> gender categories found
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Total records: {totalGenderRecords.toLocaleString()}
                          </Typography>
                        </>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          Dataset does not contain "Gender" column
                        </Typography>
                      )}
                    </Paper>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Paper 
                      elevation={0}
                      sx={{ 
                        p: 2.5, 
                        borderRadius: 2,
                        border: `1px solid ${alpha(hasAgeData ? theme.palette.success.main : theme.palette.grey[400], 0.2)}`,
                        bgcolor: alpha(hasAgeData ? theme.palette.success.main : theme.palette.grey[400], 0.02),
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: alpha(hasAgeData ? theme.palette.success.main : theme.palette.grey[400], 0.1),
                              color: hasAgeData ? theme.palette.success.main : theme.palette.grey[400],
                              mr: 1
                            }}
                          >
                            <CalendarToday sx={{ fontSize: 18 }} />
                          </Avatar>
                          <Typography variant="subtitle2" fontWeight="600">
                            Age Data
                          </Typography>
                        </Box>
                        <Chip 
                          label={hasAgeData ? "Available" : "Not Available"} 
                          size="small"
                          color={hasAgeData ? "success" : "default"}
                          variant={hasAgeData ? "filled" : "outlined"}
                        />
                      </Box>
                      
                      {hasAgeData ? (
                        <>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            Average age: <strong>{data.average_age.toFixed(1)} years</strong>
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Based on "Age" or "Customer Age" column
                          </Typography>
                        </>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          Dataset does not contain "Age" or "Customer Age" column
                        </Typography>
                      )}
                    </Paper>
                  </Grid>
                </Grid>
                
                <Alert 
                  severity="info" 
                  sx={{ 
                    mt: 3,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.info.main, 0.05),
                    border: `1px solid ${alpha(theme.palette.info.main, 0.1)}`,
                  }}
                >
                  <Typography variant="body2">
                    <strong>Recommendation:</strong> For more comprehensive demographic analysis, 
                    ensure your dataset includes both gender and age columns with complete data.
                  </Typography>
                </Alert>
              </CardContent>
            </Card>
          </Fade>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Demographics;