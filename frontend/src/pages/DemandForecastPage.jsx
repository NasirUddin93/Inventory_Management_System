import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Box,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  AlertTitle,
  Alert
} from '@mui/material';
import { Info, TrendingUp, AlertTriangle, CheckCircle } from '@mui/icons-material';
import AppShell from '../layout/AppShell';
import { inventoryService } from '../services/inventoryService';
import { toast } from 'react-toastify';

const DemandForecastPage = () => {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState('');
  const [forecastDays, setForecastDays] = useState(30);
  const [historyDays, setHistoryDays] = useState(90);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [currentStock, setCurrentStock] = useState(0);
  const [leadTime, setLeadTime] = useState(7);

  useEffect(() => {
    loadItems();
    loadDashboard();
  }, []);

  const loadItems = async () => {
    try {
      const response = await inventoryService.getItems();
      const itemList = Array.isArray(response) ? response : response?.data || [];
      setItems(itemList);
      if (itemList.length > 0) {
        setSelectedItem(itemList[0].id);
      }
    } catch (error) {
      console.error('Error loading items:', error);
    }
  };

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/v1/forecasting/dashboard');
      const result = await response.json();
      if (result.success) {
        setDashboardData(result.data);
      }
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadForecast = async () => {
    if (!selectedItem) {
      toast.error('Please select an item');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        `/api/v1/forecasting/demand?item_id=${selectedItem}&forecast_days=${forecastDays}&history_days=${historyDays}`
      );
      const result = await response.json();
      if (result.success) {
        setForecast(result.data);
      } else {
        toast.error('Failed to load forecast');
      }
    } catch (error) {
      console.error('Error loading forecast:', error);
      toast.error('Error loading forecast');
    } finally {
      setLoading(false);
    }
  };

  const loadRecommendation = async () => {
    if (!selectedItem) {
      toast.error('Please select an item');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        `/api/v1/forecasting/replenishment?item_id=${selectedItem}&current_stock=${currentStock}&lead_time_days=${leadTime}`
      );
      const result = await response.json();
      if (result.success) {
        setRecommendation(result.data);
      }
    } catch (error) {
      console.error('Error loading recommendation:', error);
      toast.error('Error loading recommendation');
    } finally {
      setLoading(false);
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'increasing':
        return 'error';
      case 'decreasing':
        return 'success';
      default:
        return 'default';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing':
        return <TrendingUp color="error" />;
      case 'decreasing':
        return <TrendingUp color="success" style={{ transform: 'rotate(180deg)' }} />;
      default:
        return <CheckCircle color="primary" />;
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'CRITICAL':
        return 'error';
      case 'HIGH':
        return 'warning';
      case 'MEDIUM':
        return 'info';
      default:
        return 'success';
    }
  };

  return (
    <AppShell>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ mb: 1 }}>
            Demand Forecasting & Inventory Planning
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Predict future demand, optimize stock levels, and get replenishment recommendations
          </Typography>
        </Box>

        {/* Dashboard Overview */}
        {dashboardData && (
          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Items Analyzed
                  </Typography>
                  <Typography variant="h5">
                    {dashboardData.items_analyzed}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    30-Day Forecast
                  </Typography>
                  <Typography variant="h5">
                    {dashboardData.total_forecasted_demand}
                  </Typography>
                  <Typography variant="caption">units</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Increasing Trend
                  </Typography>
                  <Typography variant="h5" color="error">
                    {dashboardData.trend_summary.increasing}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Stable Items
                  </Typography>
                  <Typography variant="h5" color="primary">
                    {dashboardData.trend_summary.stable}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* Forecast Section */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Demand Forecast Analysis
          </Typography>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={4}>
              <FormControl fullWidth>
                <InputLabel>Select Item</InputLabel>
                <Select
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  label="Select Item"
                >
                  {items.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.sku} - {item.name_en}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Forecast Days"
                value={forecastDays}
                onChange={(e) => setForecastDays(parseInt(e.target.value))}
                inputProps={{ min: 7, max: 365 }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                type="number"
                label="History Days"
                value={historyDays}
                onChange={(e) => setHistoryDays(parseInt(e.target.value))}
                inputProps={{ min: 30, max: 365 }}
              />
            </Grid>
          </Grid>

          <Button
            variant="contained"
            onClick={loadForecast}
            disabled={loading || !selectedItem}
            sx={{ mb: 3 }}
          >
            {loading ? <CircularProgress size={24} /> : 'Generate Forecast'}
          </Button>

          {forecast && (
            <Box>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography color="textSecondary" gutterBottom>
                        Avg Daily Demand
                      </Typography>
                      <Typography variant="h5">
                        {forecast.average_daily_demand}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography color="textSecondary" gutterBottom>
                        Std Deviation
                      </Typography>
                      <Typography variant="h5">
                        {forecast.standard_deviation}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography color="textSecondary" gutterBottom>
                        Forecast Confidence
                      </Typography>
                      <Typography variant="h5" color="primary">
                        {forecast.confidence}%
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography color="textSecondary" gutterBottom>
                        Demand Trend
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getTrendIcon(forecast.trend)}
                        <Chip
                          label={forecast.trend.toUpperCase()}
                          color={getTrendColor(forecast.trend)}
                          size="small"
                        />
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell>Date</TableCell>
                      <TableCell align="right">Forecasted Demand</TableCell>
                      <TableCell align="right">Confidence Low</TableCell>
                      <TableCell align="right">Confidence High</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {forecast.forecast.map((row, idx) => (
                      <TableRow key={idx}>
                        <TableCell>{row.date}</TableCell>
                        <TableCell align="right">{row.forecasted_demand}</TableCell>
                        <TableCell align="right">{row.confidence_interval_low}</TableCell>
                        <TableCell align="right">{row.confidence_interval_high}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}
        </Paper>

        {/* Replenishment Recommendation Section */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Replenishment Recommendation
          </Typography>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Current Stock"
                value={currentStock}
                onChange={(e) => setCurrentStock(parseInt(e.target.value))}
                inputProps={{ min: 0 }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Lead Time (Days)"
                value={leadTime}
                onChange={(e) => setLeadTime(parseInt(e.target.value))}
                inputProps={{ min: 1, max: 60 }}
              />
            </Grid>
          </Grid>

          <Button
            variant="contained"
            onClick={loadRecommendation}
            disabled={loading || !selectedItem}
          >
            {loading ? <CircularProgress size={24} /> : 'Get Recommendation'}
          </Button>

          {recommendation && (
            <Box sx={{ mt: 3 }}>
              <Alert severity={getUrgencyColor(recommendation.urgency)} sx={{ mb: 2 }}>
                <AlertTitle>{recommendation.urgency}</AlertTitle>
                {recommendation.recommendation}
              </Alert>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography color="textSecondary" gutterBottom>
                        Lead Time Demand
                      </Typography>
                      <Typography variant="h5">
                        {recommendation.lead_time_demand}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography color="textSecondary" gutterBottom>
                        Safety Stock
                      </Typography>
                      <Typography variant="h5">
                        {recommendation.safety_stock}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography color="textSecondary" gutterBottom>
                        30-Day Forecast
                      </Typography>
                      <Typography variant="h5">
                        {recommendation.future_demand_30days}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography color="textSecondary" gutterBottom>
                        Order Quantity
                      </Typography>
                      <Typography variant="h5" color="primary">
                        {recommendation.recommended_order_quantity}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}
        </Paper>
      </Container>
    </AppShell>
  );
};

export default DemandForecastPage;
