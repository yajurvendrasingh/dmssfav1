import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Card,
  CardContent,
  ToggleButton,
  ToggleButtonGroup,
  Tabs,
  Tab,
} from '@mui/material';
import {
  Business,
  Storefront,
  Inventory2,
  AttachMoney,
  People,
  ShoppingCart,
  Assessment,
  ArrowUpward,
  ArrowDownward,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart as ReBarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import DataTable from '../components/common/DataTable';

// Argon chart colors
const ARGON_COLORS = {
  primary: '#5e72e4',
  secondary: '#8392ab',
  success: '#2dce89',
  warning: '#fb6340',
  error: '#f5365c',
  info: '#11cdef',
  grid: '#e9ecef',
  text: '#8392ab',
};

// Argon chart styling helper
const argonChartStyle = {
  grid: { stroke: ARGON_COLORS.grid },
  axis: { stroke: ARGON_COLORS.text, fontSize: '0.75rem' },
  tooltip: {
    backgroundColor: '#ffffff',
    border: '1px solid #dee2e6',
    borderRadius: '0.375rem',
    fontSize: '0.875rem',
  },
};

// Argon-style Stat Card Component
const StatCard = ({ 
  title, 
  value, 
  change,
  changeLabel,
  icon,
  color = 'primary',
}: { 
  title: string; 
  value: string; 
  change?: string;
  changeLabel?: string;
  icon?: React.ReactNode;
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
}) => {
  const isPositive = change ? !change.startsWith('-') : true;
  const changeValue = change?.replace(/[+-]/g, '') || '';
  
  const colorMap = {
    primary: { bg: 'linear-gradient(87deg, #5e72e4 0, #825ee4 100%)', iconBg: 'rgba(255, 255, 255, 0.2)', changeColor: '#2dce89' },
    success: { bg: 'linear-gradient(87deg, #2dce89 0, #2dcecc 100%)', iconBg: 'rgba(255, 255, 255, 0.2)', changeColor: '#2dce89' },
    warning: { bg: 'linear-gradient(87deg, #fb6340 0, #fbb140 100%)', iconBg: 'rgba(255, 255, 255, 0.2)', changeColor: '#fb6340' },
    error: { bg: 'linear-gradient(87deg, #f5365c 0, #f56036 100%)', iconBg: 'rgba(255, 255, 255, 0.2)', changeColor: '#f5365c' },
    info: { bg: 'linear-gradient(87deg, #11cdef 0, #1171ef 100%)', iconBg: 'rgba(255, 255, 255, 0.2)', changeColor: '#11cdef' },
  };
  
  const colors = colorMap[color];
  
  return (
    <Card
      elevation={0}
      sx={{
        background: colors.bg,
        borderRadius: 3,
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        },
      }}
    >
      <CardContent sx={{ p: 3, position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', fontWeight: 500, mb: 0.5, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
      {title}
    </Typography>
            <Typography variant="h4" sx={{ color: '#ffffff', fontWeight: 700, mb: 1 }}>
      {value}
    </Typography>
          </Box>
          {icon && (
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 2,
                background: colors.iconBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
              }}
            >
              {icon}
            </Box>
          )}
        </Box>
        {change && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {isPositive ? (
              <ArrowUpward sx={{ fontSize: 14, color: colors.changeColor }} />
            ) : (
              <ArrowDownward sx={{ fontSize: 14, color: '#f5365c' }} />
            )}
            <Typography variant="body2" sx={{ color: isPositive ? colors.changeColor : '#f5365c', fontWeight: 600, fontSize: '0.875rem' }}>
              {changeValue}
            </Typography>
            {changeLabel && (
              <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.75rem', ml: 0.5 }}>
                {changeLabel}
              </Typography>
            )}
          </Box>
        )}
      </CardContent>
      {/* Decorative background pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: -20,
          right: -20,
          width: 120,
          height: 120,
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          zIndex: 0,
        }}
      />
    </Card>
  );
};

// KPI Card Component (for smaller cards)
const KPICard = ({ 
  title, 
  value, 
  valueChange,
  quantity, 
  quantityChange,
}: { 
  title: string; 
  value: string; 
  valueChange?: string;
  quantity?: string; 
  quantityChange?: string;
}) => {
  // Determine if value change is positive (not starting with -)
  const isValuePositive = valueChange ? !valueChange.startsWith('-') : false;
  // Determine if quantity change is positive (not starting with -)
  const isQtyPositive = quantityChange ? !quantityChange.startsWith('-') : false;
  
  // Background color based on value change
  const bgColor = isValuePositive ? 'rgba(59, 130, 246, 0.1)' : 'rgba(239, 68, 68, 0.1)';
  // Value text color - red for negative, blue for positive
  const valueColor = isValuePositive ? '#3b82f6' : '#ef4444';
  // Quantity text color - red for negative, blue for positive
  const qtyColor = isQtyPositive ? '#3b82f6' : '#ef4444';
  // Change text color - green for positive, red for negative
  const getChangeColor = (change: string) => {
    if (!change) return 'text.secondary';
    return change.startsWith('-') ? '#ef4444' : '#10b981';
  };
  
  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        height: '100%',
        background: bgColor,
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        },
      }}
    >
      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, fontWeight: 500, fontSize: '0.7rem' }}>
          {title}
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.25, color: valueColor, fontSize: '0.95rem' }}>
          {value}
        </Typography>
        {valueChange && (
          <Typography variant="caption" sx={{ mb: 0.5, fontSize: '0.65rem', color: getChangeColor(valueChange), fontWeight: 600, display: 'block' }}>
            {valueChange}
          </Typography>
        )}
        {quantity && (
          <Typography variant="caption" sx={{ fontSize: '0.7rem', color: qtyColor, fontWeight: 500, display: 'block' }}>
            {quantity}
          </Typography>
        )}
        {quantityChange && (
          <Typography variant="caption" sx={{ fontSize: '0.65rem', color: getChangeColor(quantityChange), fontWeight: 600, display: 'block', mt: 0.25 }}>
            {quantityChange}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

const Dashboard = () => {
  const [tabValue, setTabValue] = useState(0);
  const [filters, setFilters] = useState({
    dateRange: 'mtd', // mtd, custom
    fromDate: new Date().toISOString().split('T')[0],
    toDate: new Date().toISOString().split('T')[0],
    salesHierarchy: '',
    region: '',
    zone: '',
    channel: '',
  });
  const [metricType, setMetricType] = useState<'quantity' | 'value'>('value');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  // Mock data - replace with actual API calls
  const dailySalesData = [
    { day: 'Mon', quantity: 1200, value: 240000 },
    { day: 'Tue', quantity: 1500, value: 300000 },
    { day: 'Wed', quantity: 1800, value: 360000 },
    { day: 'Thu', quantity: 1400, value: 280000 },
    { day: 'Fri', quantity: 2000, value: 400000 },
    { day: 'Sat', quantity: 1600, value: 320000 },
    { day: 'Sun', quantity: 1300, value: 260000 },
  ];

  const weeklySalesData = [
    { week: 'W1', quantity: 8500, value: 1700000 },
    { week: 'W2', quantity: 9200, value: 1840000 },
    { week: 'W3', quantity: 8800, value: 1760000 },
    { week: 'W4', quantity: 9500, value: 1900000 },
  ];

  const monthlySalesData = [
    { month: 'Jan', quantity: 35000, value: 7000000 },
    { month: 'Feb', quantity: 38000, value: 7600000 },
    { month: 'Mar', quantity: 42000, value: 8400000 },
    { month: 'Apr', quantity: 40000, value: 8000000 },
    { month: 'May', quantity: 45000, value: 9000000 },
    { month: 'Jun', quantity: 48000, value: 9600000 },
  ];

  const focusModelData = [
    { month: 'Jan', volume: 5000, value: 1000000 },
    { month: 'Feb', volume: 5500, value: 1100000 },
    { month: 'Mar', volume: 6000, value: 1200000 },
    { month: 'Apr', volume: 5800, value: 1160000 },
    { month: 'May', volume: 6200, value: 1240000 },
    { month: 'Jun', volume: 6500, value: 1300000 },
  ];

  const shPerformanceData = [
    {
      id: '1',
      shName: 'SH North',
      ispCount: 45,
      yesterdayQty: 1200,
      mtdQty: 35000,
      avgSalesPerIsp: 777.78,
      counterSalesQty: 28000,
      marketShare: 18.5,
      zeroSaleOutlets: 3,
    },
    {
      id: '2',
      shName: 'SH South',
      ispCount: 52,
      yesterdayQty: 1500,
      mtdQty: 42000,
      avgSalesPerIsp: 807.69,
      counterSalesQty: 32000,
      marketShare: 22.1,
      zeroSaleOutlets: 2,
    },
  ];

  const nsmPerformanceData = [
    {
      id: '1',
      nsmName: 'NSM Region 1',
      ispCount: 120,
      yesterdayQty: 3500,
      mtdQty: 98000,
      avgSales: 816.67,
      counterSalesQty: 75000,
      marketShare: 51.8,
      zeroSaleOutlets: 8,
    },
    {
      id: '2',
      nsmName: 'NSM Region 2',
      ispCount: 95,
      yesterdayQty: 2800,
      mtdQty: 78000,
      avgSales: 821.05,
      counterSalesQty: 60000,
      marketShare: 41.2,
      zeroSaleOutlets: 5,
    },
  ];

  const ispPerformanceData = [
    {
      id: '1',
      ispName: 'ISP001',
      ispCode: 'ISP001',
      city: 'Mumbai',
      retailerName: 'Retailer A',
      mtdVolume: 850,
      mtdValue: 170000,
      mtdAsp: 200,
      lmtdVolume: 780,
      lmtdValue: 156000,
      lmtdAsp: 200,
    },
    {
      id: '2',
      ispName: 'ISP002',
      ispCode: 'ISP002',
      city: 'Delhi',
      retailerName: 'Retailer B',
      mtdVolume: 920,
      mtdValue: 184000,
      mtdAsp: 200,
      lmtdVolume: 850,
      lmtdValue: 170000,
      lmtdAsp: 200,
    },
  ];

  const brandShareData = [
    { name: 'Brand A', value: 35, quantity: 17500 },
    { name: 'Brand B', value: 28, quantity: 14000 },
    { name: 'Brand C', value: 22, quantity: 11000 },
    { name: 'Brand D', value: 15, quantity: 7500 },
  ];

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#3b82f6'];

  const shColumns = [
    { id: 'shName', label: 'SH Name', minWidth: 120 },
    { id: 'ispCount', label: 'No. of ISPs', minWidth: 100 },
    { id: 'yesterdayQty', label: 'Yesterday Sales Qty', minWidth: 150 },
    { id: 'mtdQty', label: 'MTD Sales Qty', minWidth: 120 },
    { id: 'avgSalesPerIsp', label: 'Avg Sales/ISP', minWidth: 130, format: (value: number) => value.toFixed(2) },
    { id: 'counterSalesQty', label: 'Counter Sales Qty', minWidth: 140 },
    { id: 'marketShare', label: 'Market Share %', minWidth: 120, format: (value: number) => `${value}%` },
    { id: 'zeroSaleOutlets', label: 'Zero Sale Outlets', minWidth: 140 },
  ];

  const nsmColumns = [
    { id: 'nsmName', label: 'NSM Name', minWidth: 150 },
    { id: 'ispCount', label: 'No. of ISPs', minWidth: 100 },
    { id: 'yesterdayQty', label: 'Yesterday Sales Qty', minWidth: 150 },
    { id: 'mtdQty', label: 'MTD Sales Qty', minWidth: 120 },
    { id: 'avgSales', label: 'Avg Sales', minWidth: 100, format: (value: number) => value.toFixed(2) },
    { id: 'counterSalesQty', label: 'Counter Sales Qty', minWidth: 140 },
    { id: 'marketShare', label: 'Market Share %', minWidth: 120, format: (value: number) => `${value}%` },
    { id: 'zeroSaleOutlets', label: 'Zero Sale Outlets', minWidth: 140 },
  ];

  const ispColumns = [
    { id: 'ispName', label: 'ISP Name', minWidth: 120 },
    { id: 'ispCode', label: 'ISP Code', minWidth: 100 },
    { id: 'city', label: 'City', minWidth: 100 },
    { id: 'retailerName', label: 'Retailer Name', minWidth: 150 },
    { id: 'mtdVolume', label: 'MTD Volume', minWidth: 120 },
    { id: 'mtdValue', label: 'MTD Value', minWidth: 120, format: (value: number) => `₹${value.toLocaleString()}` },
    { id: 'mtdAsp', label: 'MTD ASP', minWidth: 100, format: (value: number) => `₹${value}` },
    { id: 'lmtdVolume', label: 'LMTD Volume', minWidth: 120 },
    { id: 'lmtdValue', label: 'LMTD Value', minWidth: 120, format: (value: number) => `₹${value.toLocaleString()}` },
    { id: 'lmtdAsp', label: 'LMTD ASP', minWidth: 100, format: (value: number) => `₹${value}` },
  ];

  const BusinessDashboard = () => (
    <Box>
      {/* Top Stat Cards - Argon Style */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Today's Sales"
            value="₹53,000"
            change="+55%"
            changeLabel="since yesterday"
            icon={<AttachMoney sx={{ fontSize: 28 }} />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Today's Users"
            value="2,300"
            change="+3%"
            changeLabel="since last week"
            icon={<People sx={{ fontSize: 28 }} />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="New Clients"
            value="+3,462"
            change="-2%"
            changeLabel="last quarter"
            icon={<ShoppingCart sx={{ fontSize: 28 }} />}
            color="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Sales"
            value="₹103,430"
            change="+5%"
            changeLabel="than last month"
            icon={<Assessment sx={{ fontSize: 28 }} />}
            color="info"
          />
        </Grid>
      </Grid>

      {/* Global Filters */}
      <Card 
        elevation={0} 
        sx={{ 
          border: 'none',
          borderRadius: 2, 
          mb: 3,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
            Global Filters
      </Typography>
          <Grid container spacing={1.5}>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Date Range"
                select
                value={filters.dateRange}
                onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                size="small"
              >
                <MenuItem value="today">Today</MenuItem>
                <MenuItem value="mtd">MTD</MenuItem>
                <MenuItem value="custom">Custom</MenuItem>
              </TextField>
            </Grid>
            {filters.dateRange === 'custom' && (
              <>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    fullWidth
                    label="From Date"
                    type="date"
                    value={filters.fromDate}
                    onChange={(e) => setFilters({ ...filters, fromDate: e.target.value })}
                    size="small"
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    fullWidth
                    label="To Date"
                    type="date"
                    value={filters.toDate}
                    onChange={(e) => setFilters({ ...filters, toDate: e.target.value })}
                    size="small"
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </>
            )}
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Sales Hierarchy"
                select
                value={filters.salesHierarchy}
                onChange={(e) => setFilters({ ...filters, salesHierarchy: e.target.value })}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="sh">SH</MenuItem>
                <MenuItem value="region">Region</MenuItem>
                <MenuItem value="zone">Zone</MenuItem>
              </TextField>
            </Grid>
            {filters.salesHierarchy === 'region' && (
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Region"
                  select
                  value={filters.region}
                  onChange={(e) => setFilters({ ...filters, region: e.target.value })}
                  size="small"
                >
                  <MenuItem value="">All Regions</MenuItem>
                  <MenuItem value="north">North</MenuItem>
                  <MenuItem value="south">South</MenuItem>
                  <MenuItem value="east">East</MenuItem>
                  <MenuItem value="west">West</MenuItem>
                </TextField>
              </Grid>
            )}
            {filters.salesHierarchy === 'zone' && (
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Zone"
                  select
                  value={filters.zone}
                  onChange={(e) => setFilters({ ...filters, zone: e.target.value })}
                  size="small"
                >
                  <MenuItem value="">All Zones</MenuItem>
                  <MenuItem value="zone1">Zone 1</MenuItem>
                  <MenuItem value="zone2">Zone 2</MenuItem>
                </TextField>
              </Grid>
            )}
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Channel"
                select
                value={filters.channel}
                onChange={(e) => setFilters({ ...filters, channel: e.target.value })}
                size="small"
              >
                <MenuItem value="">All Channels</MenuItem>
                <MenuItem value="channel1">Channel 1</MenuItem>
                <MenuItem value="channel2">Channel 2</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 1 }}>
                <Typography variant="body2">Metric Type:</Typography>
                <ToggleButtonGroup
                  value={metricType}
                  exclusive
                  onChange={(_e, newValue) => newValue && setMetricType(newValue)}
                  size="small"
                >
                  <ToggleButton value="quantity">Quantity</ToggleButton>
                  <ToggleButton value="value">Value</ToggleButton>
                </ToggleButtonGroup>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Sales Trend Daily and KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {/* Sales Trend Daily - Left Side */}
        <Grid item xs={12} md={6}>
          <Card 
            elevation={0} 
            sx={{ 
              border: 'none', 
              borderRadius: 2, 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              },
            }}
          >
            <CardContent sx={{ p: 3, '&:last-child': { pb: 3 }, flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#ffffff' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
                  Sales Trend [DAY]
                </Typography>
                <ToggleButtonGroup
                  value={metricType}
                  exclusive
                  onChange={(_e, newValue) => newValue && setMetricType(newValue)}
                  size="small"
                  sx={{ height: '28px' }}
                >
                  <ToggleButton value="quantity" sx={{ px: 1.5, py: 0.5, fontSize: '0.75rem' }}>QTY</ToggleButton>
                  <ToggleButton value="value" sx={{ px: 1.5, py: 0.5, fontSize: '0.75rem' }}>VAL</ToggleButton>
                </ToggleButtonGroup>
              </Box>
              <Box sx={{ flex: 1, minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailySalesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
                    <XAxis 
                      dataKey="day" 
                      stroke="#8392ab"
                      style={{ fontSize: '0.75rem' }}
                    />
                    <YAxis 
                      stroke="#8392ab"
                      style={{ fontSize: '0.75rem' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#ffffff',
                        border: '1px solid #dee2e6',
                        borderRadius: '0.375rem',
                        fontSize: '0.875rem',
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey={metricType === 'quantity' ? 'quantity' : 'value'} 
                      stroke="#5e72e4" 
                      strokeWidth={2}
                      dot={{ fill: '#5e72e4', r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* KPI Cards - Right Side */}
        <Grid item xs={12} md={6}>
          <Card 
            elevation={0} 
            sx={{ 
              border: 'none', 
              borderRadius: 2, 
              height: '100%',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
            }}
          >
            <CardContent sx={{ p: 3, '&:last-child': { pb: 3 }, height: '100%', backgroundColor: '#ffffff' }}>
              <Grid container spacing={2} sx={{ height: '100%' }}>
                <Grid item xs={12} sm={6} md={4}>
                  <KPICard
                    title="Yesterday Sales"
                    value="₹394.01M"
                    valueChange="-17% VS PREV. DAY"
                    quantity="29.24K Units"
                    quantityChange="-16% VS PREV. DAY"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <KPICard
                    title="MTD Sales"
                    value="₹869.22M"
                    valueChange="64% VS PREV. MONTH"
                    quantity="64.13K Units"
                    quantityChange="57% VS PREV. MONTH"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <KPICard
                    title="Last Month Sales"
                    value="₹8.99B"
                    valueChange="7% VS PREV. MONTH"
                    quantity="706.5K Units"
                    quantityChange="9% VS PREV. MONTH"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <KPICard
                    title="Avg. Daily Sales [3M]"
                    value="₹405.83M"
                    valueChange="-15% VS PREV. AVG. MTD"
                    quantity="29.42K Units"
                    quantityChange="-7% VS PREV. AVG. MTD"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <KPICard
                    title="QTD Sales"
                    value="₹869.22M"
                    valueChange="-51% VS PREV. QTD"
                    quantity="64.13K Units"
                    quantityChange="-46% VS PREV. QTD"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <KPICard
                    title="Last Quarter Sales"
                    value="₹37.69B"
                    valueChange="-12% VS PREV. QTD"
                    quantity="2.73M Units"
                    quantityChange="-4% VS PREV. QTD"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Sales Trends - Weekly and Monthly */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Card 
            elevation={0} 
            sx={{ 
              border: 'none', 
              borderRadius: 2,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: 'text.primary' }}>
                Sales Trend - Weekly
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <ReBarChart data={weeklySalesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={argonChartStyle.grid.stroke} />
                  <XAxis dataKey="week" stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                  <YAxis stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                  <Tooltip contentStyle={argonChartStyle.tooltip} />
                  <Legend wrapperStyle={{ fontSize: '0.75rem', color: ARGON_COLORS.text }} />
                  <Bar 
                    dataKey={metricType === 'quantity' ? 'quantity' : 'value'} 
                    fill={ARGON_COLORS.success} 
                    name={metricType === 'quantity' ? 'Sales Quantity' : 'Sales Value'}
                    radius={[4, 4, 0, 0]}
                  />
                </ReBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card 
            elevation={0} 
            sx={{ 
              border: 'none', 
              borderRadius: 2,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              },
            }}
          >
            <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
                Sales Trend - Monthly
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <ReBarChart data={monthlySalesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={argonChartStyle.grid.stroke} />
                  <XAxis dataKey="month" stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                  <YAxis stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                  <Tooltip contentStyle={argonChartStyle.tooltip} />
                  <Legend wrapperStyle={{ fontSize: '0.75rem', color: ARGON_COLORS.text }} />
                  <Bar 
                    dataKey={metricType === 'quantity' ? 'quantity' : 'value'} 
                    fill={ARGON_COLORS.warning} 
                    name={metricType === 'quantity' ? 'Sales Quantity' : 'Sales Value'}
                    radius={[4, 4, 0, 0]}
                  />
                </ReBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Focus Model Performance */}
          <Card 
            elevation={0} 
            sx={{ 
              border: 'none',
              borderRadius: 2, 
              mb: 4,
              backgroundColor: '#ffffff',
              boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
            }}
          >
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
              Focus Model Performance
            </Typography>
            <TextField
              select
              label="Product/Model"
              size="small"
              sx={{ minWidth: 150 }}
              SelectProps={{
                multiple: true,
                value: selectedProducts,
                onChange: (e) => setSelectedProducts(e.target.value as string[]),
              }}
            >
              <MenuItem value="model1">Model 1</MenuItem>
              <MenuItem value="model2">Model 2</MenuItem>
              <MenuItem value="model3">Model 3</MenuItem>
            </TextField>
          </Box>
          <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
              <KPICard title="MTD Volume" value="6,500"  />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
              <KPICard title="LMTD Volume" value="5,800"  />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
              <KPICard title="Growth %" value="+12.1%"  />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
              <KPICard title="MTD Value" value="₹13,00,000"  />
        </Grid>
      </Grid>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: 'text.primary' }}>
            Last 6 Months Sales Trend
          </Typography>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={focusModelData}>
              <CartesianGrid strokeDasharray="3 3" stroke={argonChartStyle.grid.stroke} />
              <XAxis dataKey="month" stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
              <YAxis yAxisId="left" stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
              <YAxis yAxisId="right" orientation="right" stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
              <Tooltip contentStyle={argonChartStyle.tooltip} />
              <Legend wrapperStyle={{ fontSize: '0.75rem', color: ARGON_COLORS.text }} />
              <Line yAxisId="left" type="monotone" dataKey="volume" stroke={ARGON_COLORS.primary} name="Volume" strokeWidth={2} dot={{ fill: ARGON_COLORS.primary, r: 4 }} activeDot={{ r: 6 }} />
              <Line yAxisId="right" type="monotone" dataKey="value" stroke={ARGON_COLORS.success} name="Value" strokeWidth={2} dot={{ fill: ARGON_COLORS.success, r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* SH Performance */}
          <Card 
            elevation={0} 
            sx={{ 
              border: 'none',
              borderRadius: 2, 
              mb: 4,
              backgroundColor: '#ffffff',
              boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
            }}
          >
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: 'text.primary' }}>
            SH Performance (Sales Head / State Head)
          </Typography>
          <DataTable columns={shColumns} rows={shPerformanceData} />
        </CardContent>
      </Card>

      {/* NSM Performance */}
      <Card 
        elevation={0} 
        sx={{ 
          border: '1px solid', 
          borderColor: 'divider', 
          borderRadius: 2, 
          mb: 3,
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: 'text.primary' }}>
            NSM Performance (National / Regional Sales Manager)
          </Typography>
          <DataTable columns={nsmColumns} rows={nsmPerformanceData} />
        </CardContent>
      </Card>

      {/* ISP Performance */}
      <Card 
        elevation={0} 
        sx={{ 
          border: '1px solid', 
          borderColor: 'divider', 
          borderRadius: 2, 
          mb: 3,
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: 'text.primary' }}>
            ISP Performance
          </Typography>
          <DataTable columns={ispColumns} rows={ispPerformanceData} />
        </CardContent>
      </Card>

      {/* Counter Share / Brand Share Analysis */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Card 
            elevation={0} 
            sx={{ 
              border: 'none', 
              borderRadius: 2,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: 'text.primary' }}>
                Brand Share Analysis
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <RePieChart>
                  <Pie
                    data={brandShareData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {brandShareData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RePieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card 
            elevation={0} 
            sx={{ 
              border: 'none', 
              borderRadius: 2,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: 'text.primary' }}>
                Brand Sales Quantity
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <ReBarChart data={brandShareData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="quantity" fill="#6366f1" name="Sales Quantity" />
                </ReBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Derived Metrics */}
      <Card 
        elevation={0} 
        sx={{ 
          border: '1px solid', 
          borderColor: 'divider', 
          borderRadius: 2,
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: 'text.primary' }}>
            Derived / Supporting Metrics
          </Typography>
      <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <KPICard title="Zero Sale ISP Count (Yesterday)" value="5"  />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <KPICard title="Total ISPs Present (Yesterday)" value="197"  />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <KPICard title="ASP (Average Selling Price)" value="₹200"  />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <KPICard title="Growth % (MTD vs LMTD)" value="+12.5%"  />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );

  const ChannelDashboard = () => {
    const [channelFilters, setChannelFilters] = useState({
      dateContext: 'mtd', // current, mtd
      salesHierarchy: '',
      channel: '',
      distributor: '',
    });
    const [channelMetricType, setChannelMetricType] = useState<'quantity' | 'value'>('quantity');

    // Mock data - replace with actual API calls
    const distributorSalesTrendData = [
      { month: 'Jan', primary: 5000, secondary: 3000, tertiary: 2000 },
      { month: 'Feb', primary: 5500, secondary: 3200, tertiary: 2100 },
      { month: 'Mar', primary: 6000, secondary: 3500, tertiary: 2200 },
      { month: 'Apr', primary: 5800, secondary: 3400, tertiary: 2300 },
      { month: 'May', primary: 6200, secondary: 3600, tertiary: 2400 },
      { month: 'Jun', primary: 6500, secondary: 3800, tertiary: 2500 },
    ];

    const distributorMtdData = [
      {
        id: '1',
        distributor: 'Distributor A',
        primarySales: 6500,
        secondarySales: 3800,
        tertiarySales: 2500,
        drr: 216.67,
        lmtd: 5800,
      },
      {
        id: '2',
        distributor: 'Distributor B',
        primarySales: 7200,
        secondarySales: 4200,
        tertiarySales: 2800,
        drr: 240.0,
        lmtd: 6500,
      },
    ];

    const productSalesData = [
      { product: 'Product A', month: 'Jan', quantity: 1200, value: 240000 },
      { product: 'Product A', month: 'Feb', quantity: 1350, value: 270000 },
      { product: 'Product B', month: 'Jan', quantity: 800, value: 160000 },
      { product: 'Product B', month: 'Feb', quantity: 900, value: 180000 },
    ];

    const retailerSalesData = [
      {
        id: '1',
        retailer: 'Retailer A',
        groupType: 'Top',
        quantity: 850,
        value: 170000,
      },
      {
        id: '2',
        retailer: 'Retailer B',
        groupType: 'Individual',
        quantity: 620,
        value: 124000,
      },
      {
        id: '3',
        retailer: 'Retailer C',
        groupType: 'Bottom',
        quantity: 450,
        value: 90000,
      },
    ];

    const distributorPerformanceData = [
      {
        id: '1',
        distributorName: 'Distributor A',
        primarySalesQty: 6500,
        tertiarySalesQty: 2500,
        drr: 216.67,
        lmtdQty: 5800,
        woi: 3.2,
        m1Qty: 6000,
        m2Qty: 5500,
        m3Qty: 5200,
        soh: 21000,
      },
      {
        id: '2',
        distributorName: 'Distributor B',
        primarySalesQty: 7200,
        tertiarySalesQty: 2800,
        drr: 240.0,
        lmtdQty: 6500,
        woi: 3.5,
        m1Qty: 6800,
        m2Qty: 6200,
        m3Qty: 5800,
        soh: 25200,
      },
    ];

    const productPerformanceData = [
      {
        id: '1',
        product: 'Product A',
        primarySalesQty: 3500,
        tertiarySalesQty: 1200,
        drr: 116.67,
        lmtdQty: 3200,
        m1Qty: 3300,
        m2Qty: 3100,
        m3Qty: 3000,
      },
      {
        id: '2',
        product: 'Product B',
        primarySalesQty: 2800,
        tertiarySalesQty: 1000,
        drr: 93.33,
        lmtdQty: 2600,
        m1Qty: 2700,
        m2Qty: 2600,
        m3Qty: 2500,
      },
    ];

    const retailerPerformanceData = [
      {
        id: '1',
        retailerName: 'Retailer A',
        primarySalesQty: 850,
        tertiarySalesQty: 320,
        drr: 28.33,
        lmtdQty: 780,
        m1Qty: 800,
        m2Qty: 750,
        m3Qty: 720,
      },
      {
        id: '2',
        retailerName: 'Retailer B',
        primarySalesQty: 620,
        tertiarySalesQty: 240,
        drr: 20.67,
        lmtdQty: 580,
        m1Qty: 600,
        m2Qty: 570,
        m3Qty: 550,
      },
    ];

    const distributorMtdColumns = [
      { id: 'distributor', label: 'Distributor', minWidth: 150 },
      { id: 'primarySales', label: 'Primary Sales (MTD)', minWidth: 150 },
      { id: 'secondarySales', label: 'Secondary Sales (MTD)', minWidth: 160 },
      { id: 'tertiarySales', label: 'Tertiary Sales (MTD)', minWidth: 160 },
      { id: 'drr', label: 'DRR', minWidth: 100, format: (value: number) => value.toFixed(2) },
      { id: 'lmtd', label: 'LMTD', minWidth: 100 },
    ];

    const retailerSalesColumns = [
      { id: 'retailer', label: 'Retailer', minWidth: 150 },
      { id: 'groupType', label: 'Group Type', minWidth: 120 },
      { id: 'quantity', label: 'Sales Quantity', minWidth: 130 },
      { id: 'value', label: 'Sales Value', minWidth: 130, format: (value: number) => `₹${value.toLocaleString()}` },
    ];

    const distributorPerformanceColumns = [
      { id: 'distributorName', label: 'Distributor Name', minWidth: 150 },
      { id: 'primarySalesQty', label: 'Primary Sales Qty', minWidth: 140 },
      { id: 'tertiarySalesQty', label: 'Tertiary Sales Qty', minWidth: 140 },
      { id: 'drr', label: 'DRR', minWidth: 100, format: (value: number) => value.toFixed(2) },
      { id: 'lmtdQty', label: 'LMTD Qty', minWidth: 100 },
      { id: 'woi', label: 'WOI', minWidth: 80, format: (value: number) => value.toFixed(1) },
      { id: 'm1Qty', label: 'M-1 Qty', minWidth: 100 },
      { id: 'm2Qty', label: 'M-2 Qty', minWidth: 100 },
      { id: 'm3Qty', label: 'M-3 Qty', minWidth: 100 },
      { id: 'soh', label: 'SOH', minWidth: 100 },
    ];

    const productPerformanceColumns = [
      { id: 'product', label: 'Product / SKU', minWidth: 150 },
      { id: 'primarySalesQty', label: 'Primary Sales Qty', minWidth: 140 },
      { id: 'tertiarySalesQty', label: 'Tertiary Sales Qty', minWidth: 140 },
      { id: 'drr', label: 'DRR', minWidth: 100, format: (value: number) => value.toFixed(2) },
      { id: 'lmtdQty', label: 'LMTD Qty', minWidth: 100 },
      { id: 'm1Qty', label: 'M-1 Qty', minWidth: 100 },
      { id: 'm2Qty', label: 'M-2 Qty', minWidth: 100 },
      { id: 'm3Qty', label: 'M-3 Qty', minWidth: 100 },
    ];

    const retailerPerformanceColumns = [
      { id: 'retailerName', label: 'Retailer Name', minWidth: 150 },
      { id: 'primarySalesQty', label: 'Primary Sales Qty', minWidth: 140 },
      { id: 'tertiarySalesQty', label: 'Tertiary Sales Qty', minWidth: 150 },
      { id: 'drr', label: 'DRR', minWidth: 100, format: (value: number) => value.toFixed(2) },
      { id: 'lmtdQty', label: 'LMTD Qty', minWidth: 100 },
      { id: 'm1Qty', label: 'M-1 Qty', minWidth: 100 },
      { id: 'm2Qty', label: 'M-2 Qty', minWidth: 100 },
      { id: 'm3Qty', label: 'M-3 Qty', minWidth: 100 },
    ];

    return (
      <Box>
        {/* Global Filters */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
              Global Filters
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Date Context"
                  select
                  value={channelFilters.dateContext}
                  onChange={(e) => setChannelFilters({ ...channelFilters, dateContext: e.target.value })}
                  size="small"
                >
                  <MenuItem value="current">Current</MenuItem>
                  <MenuItem value="mtd">MTD</MenuItem>
                </TextField>
        </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Sales Hierarchy (SH)"
                  select
                  value={channelFilters.salesHierarchy}
                  onChange={(e) => setChannelFilters({ ...channelFilters, salesHierarchy: e.target.value })}
                  size="small"
                >
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="sh1">SH 1</MenuItem>
                  <MenuItem value="sh2">SH 2</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Channel"
                  select
                  value={channelFilters.channel}
                  onChange={(e) => setChannelFilters({ ...channelFilters, channel: e.target.value })}
                  size="small"
                >
                  <MenuItem value="">All Channels</MenuItem>
                  <MenuItem value="channel1">Channel 1</MenuItem>
                  <MenuItem value="channel2">Channel 2</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Distributor"
                  select
                  value={channelFilters.distributor}
                  onChange={(e) => setChannelFilters({ ...channelFilters, distributor: e.target.value })}
                  size="small"
                >
                  <MenuItem value="">All Distributors</MenuItem>
                  <MenuItem value="dist1">Distributor A</MenuItem>
                  <MenuItem value="dist2">Distributor B</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 1 }}>
                  <Typography variant="body2">Metric Type:</Typography>
                  <ToggleButtonGroup
                    value={channelMetricType}
                    exclusive
                    onChange={(_e, newValue) => newValue && setChannelMetricType(newValue)}
                    size="small"
                  >
                    <ToggleButton value="quantity">Quantity</ToggleButton>
                    <ToggleButton value="value">Value</ToggleButton>
                  </ToggleButtonGroup>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Distributor Sales Trend */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
              Distributor Sales Trend (Monthly)
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <ReBarChart data={distributorSalesTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke={argonChartStyle.grid.stroke} />
                <XAxis dataKey="month" stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                <YAxis stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                <Tooltip contentStyle={argonChartStyle.tooltip} />
                <Legend wrapperStyle={{ fontSize: '0.75rem', color: ARGON_COLORS.text }} />
                <Bar dataKey="primary" fill={ARGON_COLORS.primary} name="Primary Sales" radius={[4, 4, 0, 0]} />
                <Bar dataKey="secondary" fill={ARGON_COLORS.success} name="Secondary Sales" radius={[4, 4, 0, 0]} />
                <Bar dataKey="tertiary" fill={ARGON_COLORS.warning} name="Tertiary Sales" radius={[4, 4, 0, 0]} />
              </ReBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Distributor MTD Sales Summary */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
              Distributor MTD Sales Summary
            </Typography>
            <DataTable columns={distributorMtdColumns} rows={distributorMtdData} />
          </CardContent>
        </Card>

        {/* Product Sales */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
              Product Sales
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <ReBarChart data={productSalesData}>
                <CartesianGrid strokeDasharray="3 3" stroke={argonChartStyle.grid.stroke} />
                <XAxis dataKey="product" stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                <YAxis stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                <Tooltip contentStyle={argonChartStyle.tooltip} />
                <Legend wrapperStyle={{ fontSize: '0.75rem', color: ARGON_COLORS.text }} />
                <Bar dataKey={channelMetricType === 'quantity' ? 'quantity' : 'value'} fill={ARGON_COLORS.primary} name={channelMetricType === 'quantity' ? 'Sales Quantity' : 'Sales Value'} radius={[4, 4, 0, 0]} />
              </ReBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Product Overall Summary */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
              Product Overall Summary
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="LMTD Quantity" value="32,000"  />
        </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="MTD Quantity" value="35,000"  />
      </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="Activation Quantity" value="2,500"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="DRR" value="1,166.67"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="M-1 Quantity" value="33,000"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="M-2 Quantity" value="31,000"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="M-3 Quantity" value="30,000"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="M-4 Quantity" value="29,500"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="M-5 Quantity" value="29,000"  />
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Retailer Sales */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
              Retailer Sales
            </Typography>
            <DataTable columns={retailerSalesColumns} rows={retailerSalesData} />
          </CardContent>
        </Card>

        {/* Retailer MTD Summary */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
              Retailer MTD Summary
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="LMTD Quantity" value="1,920"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="MTD Quantity" value="2,100"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="Activation Quantity" value="150"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="DRR" value="70.0"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="M-1 Quantity" value="2,000"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="M-2 Quantity" value="1,900"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="M-3 Quantity" value="1,850"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="M-4 Quantity" value="1,800"  />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <KPICard title="M-5 Quantity" value="1,750"  />
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Distributor Performance */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
              Distributor Performance
            </Typography>
            <DataTable columns={distributorPerformanceColumns} rows={distributorPerformanceData} />
          </CardContent>
        </Card>

        {/* Product Performance */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
              Product Performance
            </Typography>
            <DataTable columns={productPerformanceColumns} rows={productPerformanceData} />
          </CardContent>
        </Card>

        {/* Retailer Performance */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
              Retailer Performance
            </Typography>
            <DataTable columns={retailerPerformanceColumns} rows={retailerPerformanceData} />
          </CardContent>
        </Card>

        {/* Derived / Supporting Metrics */}
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
              Derived / Supporting Metrics
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <KPICard title="DRR (Daily Run Rate)" value="1,166.67"  />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <KPICard title="WOI (Weeks of Inventory)" value="3.2"  />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <KPICard title="LMTD (Last Month Till Date)" value="32,000"  />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <KPICard title="Activation Quantity" value="2,500"  />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <KPICard title="Stock on Hand (SOH)" value="21,000"  />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <KPICard title="M-1 Historical Sales" value="33,000"  />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <KPICard title="M-2 Historical Sales" value="31,000"  />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <KPICard title="M-3 Historical Sales" value="30,000"  />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    );
  };

  const InventoryDashboard = () => {
    const [inventoryFilters, setInventoryFilters] = useState({
      dateContext: 'mtd',
      salesHierarchy: '',
      channel: '',
      distributor: '',
    });
    const [inventoryMetricType, setInventoryMetricType] = useState<'quantity' | 'value'>('quantity');

    const inventorySplitData = [
      { name: 'Online', value: 35, quantity: 35000 },
      { name: 'Offline', value: 65, quantity: 65000 },
    ];

    const offlineInventoryData = [
      { type: 'Direct Distributor', quantity: 25000, value: 5000000 },
      { type: 'National Distributor', quantity: 20000, value: 4000000 },
      { type: 'Retailer', quantity: 15000, value: 3000000 },
      { type: 'Warehouse', quantity: 5000, value: 1000000 },
    ];

    const distributorInventorySummaryData = [
      { id: '1', distributor: 'Distributor A', inventoryUnits: 25000, inventoryValue: 5000000, woi: 3.2 },
      { id: '2', distributor: 'Distributor B', inventoryUnits: 30000, inventoryValue: 6000000, woi: 3.5 },
    ];

    const productStockData = [
      { id: '1', product: 'Product A', stockQuantity: 12000, stockValue: 2400000 },
      { id: '2', product: 'Product B', stockQuantity: 15000, stockValue: 3000000 },
      { id: '3', product: 'Product C', stockQuantity: 10000, stockValue: 2000000 },
    ];

    const retailerStockData = [
      { id: '1', retailer: 'Retailer A', groupType: 'Top', stockQuantity: 8500, stockValue: 1700000 },
      { id: '2', retailer: 'Retailer B', groupType: 'Individual', stockQuantity: 6200, stockValue: 1240000 },
      { id: '3', retailer: 'Retailer C', groupType: 'Bottom', stockQuantity: 4500, stockValue: 900000 },
    ];

    const distributorInventoryDetailedData = [
      { id: '1', distributorName: 'Distributor A', product: 'Product A', inventoryQuantity: 5000, inventoryValue: 1000000 },
      { id: '2', distributorName: 'Distributor A', product: 'Product B', inventoryQuantity: 6000, inventoryValue: 1200000 },
      { id: '3', distributorName: 'Distributor B', product: 'Product A', inventoryQuantity: 7000, inventoryValue: 1400000 },
    ];

    const productInventoryData = [
      { id: '1', product: 'Product A', distributorInventoryQty: 12000, distributorInventoryValue: 2400000, retailerInventoryQty: 8500, retailerInventoryValue: 1700000, woi: 3.2 },
      { id: '2', product: 'Product B', distributorInventoryQty: 15000, distributorInventoryValue: 3000000, retailerInventoryQty: 10000, retailerInventoryValue: 2000000, woi: 3.5 },
    ];

    const retailerInventoryDetailedData = [
      { id: '1', retailerName: 'Retailer A', product: 'Product A', inventoryQuantity: 3500 },
      { id: '2', retailerName: 'Retailer A', product: 'Product B', inventoryQuantity: 5000 },
      { id: '3', retailerName: 'Retailer B', product: 'Product A', inventoryQuantity: 3000 },
    ];

    const distributorInventorySummaryColumns = [
      { id: 'distributor', label: 'Distributor', minWidth: 150 },
      { id: 'inventoryUnits', label: 'Inventory Units', minWidth: 140 },
      { id: 'inventoryValue', label: 'Inventory Value', minWidth: 150, format: (value: number) => `₹${value.toLocaleString()}` },
      { id: 'woi', label: 'WOI', minWidth: 100, format: (value: number) => value.toFixed(1) },
    ];

    const productStockColumns = [
      { id: 'product', label: 'Product / SKU', minWidth: 150 },
      { id: 'stockQuantity', label: 'Stock Quantity', minWidth: 140 },
      { id: 'stockValue', label: 'Stock Value', minWidth: 130, format: (value: number) => `₹${value.toLocaleString()}` },
    ];

    const retailerStockColumns = [
      { id: 'retailer', label: 'Retailer', minWidth: 150 },
      { id: 'groupType', label: 'Group Type', minWidth: 120 },
      { id: 'stockQuantity', label: 'Stock Quantity', minWidth: 140 },
      { id: 'stockValue', label: 'Stock Value', minWidth: 130, format: (value: number) => `₹${value.toLocaleString()}` },
    ];

    const distributorInventoryDetailedColumns = [
      { id: 'distributorName', label: 'Distributor Name', minWidth: 150 },
      { id: 'product', label: 'Product / SKU', minWidth: 150 },
      { id: 'inventoryQuantity', label: 'Inventory Quantity', minWidth: 160 },
      { id: 'inventoryValue', label: 'Inventory Value', minWidth: 150, format: (value: number) => `₹${value.toLocaleString()}` },
    ];

    const productInventoryColumns = [
      { id: 'product', label: 'Product / SKU', minWidth: 150 },
      { id: 'distributorInventoryQty', label: 'Distributor Inventory Qty', minWidth: 180 },
      { id: 'distributorInventoryValue', label: 'Distributor Inventory Value', minWidth: 200, format: (value: number) => `₹${value.toLocaleString()}` },
      { id: 'retailerInventoryQty', label: 'Retailer Inventory Qty', minWidth: 170 },
      { id: 'retailerInventoryValue', label: 'Retailer Inventory Value', minWidth: 180, format: (value: number) => `₹${value.toLocaleString()}` },
      { id: 'woi', label: 'WOI', minWidth: 100, format: (value: number) => value.toFixed(1) },
    ];

    const retailerInventoryDetailedColumns = [
      { id: 'retailerName', label: 'Retailer Name', minWidth: 150 },
      { id: 'product', label: 'Product / SKU', minWidth: 150 },
      { id: 'inventoryQuantity', label: 'Inventory Quantity', minWidth: 160 },
    ];

    const totalDistributorInventory = offlineInventoryData.filter(item => item.type === 'Direct Distributor' || item.type === 'National Distributor').reduce((sum, item) => sum + item.quantity, 0);
    const totalRetailerInventory = offlineInventoryData.filter(item => item.type === 'Retailer').reduce((sum, item) => sum + item.quantity, 0);
    const totalStockQuantity = productStockData.reduce((sum, item) => sum + item.stockQuantity, 0);
    const totalStockValue = productStockData.reduce((sum, item) => sum + item.stockValue, 0);
    const totalRetailerStockQuantity = retailerStockData.reduce((sum, item) => sum + item.stockQuantity, 0);
    const totalRetailerStockValue = retailerStockData.reduce((sum, item) => sum + item.stockValue, 0);

    return (
      <Box>
        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Global Filters</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Date Context" select value={inventoryFilters.dateContext} onChange={(e) => setInventoryFilters({ ...inventoryFilters, dateContext: e.target.value })} size="small">
                  <MenuItem value="current">Current</MenuItem>
                  <MenuItem value="mtd">MTD</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Sales Hierarchy (SH)" select value={inventoryFilters.salesHierarchy} onChange={(e) => setInventoryFilters({ ...inventoryFilters, salesHierarchy: e.target.value })} size="small">
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="sh1">SH 1</MenuItem>
                  <MenuItem value="sh2">SH 2</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Channel" select value={inventoryFilters.channel} onChange={(e) => setInventoryFilters({ ...inventoryFilters, channel: e.target.value })} size="small">
                  <MenuItem value="">All Channels</MenuItem>
                  <MenuItem value="channel1">Channel 1</MenuItem>
                  <MenuItem value="channel2">Channel 2</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Distributor" select value={inventoryFilters.distributor} onChange={(e) => setInventoryFilters({ ...inventoryFilters, distributor: e.target.value })} size="small">
                  <MenuItem value="">All Distributors</MenuItem>
                  <MenuItem value="dist1">Distributor A</MenuItem>
                  <MenuItem value="dist2">Distributor B</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 1 }}>
                  <Typography variant="body2">Metric Type:</Typography>
                  <ToggleButtonGroup value={inventoryMetricType} exclusive onChange={(_e, newValue) => newValue && setInventoryMetricType(newValue)} size="small">
                    <ToggleButton value="quantity">Quantity</ToggleButton>
                    <ToggleButton value="value">Value</ToggleButton>
                  </ToggleButtonGroup>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ border: 'none', borderRadius: 2, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
              <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Inventory Split (Online / Offline)</Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <RePieChart>
                    <Pie data={inventorySplitData} cx="50%" cy="50%" labelLine={false} label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`} outerRadius={80} fill="#8884d8" dataKey="value">
                      {inventorySplitData.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={argonChartStyle.tooltip} />
                  </RePieChart>
                </ResponsiveContainer>
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-around' }}>
                  {inventorySplitData.map((item, index) => (
                    <Box key={item.name} sx={{ textAlign: 'center' }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: COLORS[index % COLORS.length] }}>{item.quantity.toLocaleString()}</Typography>
                      <Typography variant="body2" color="text.secondary">{item.name} ({item.value}%)</Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ border: 'none', borderRadius: 2, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
              <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Total Inventory Units</Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', mb: 2 }}>{inventorySplitData.reduce((sum, item) => sum + item.quantity, 0).toLocaleString()}</Typography>
                <Box sx={{ mt: 3 }}>
                  {inventorySplitData.map((item) => (
                    <Box key={item.name} sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2">{item.name}</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.quantity.toLocaleString()} ({item.value}%)</Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Offline Inventory</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <ResponsiveContainer width="100%" height={250}>
                  <ReBarChart data={offlineInventoryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={argonChartStyle.grid.stroke} />
                    <XAxis dataKey="type" stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                    <YAxis stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                    <Tooltip contentStyle={argonChartStyle.tooltip} />
                    <Legend wrapperStyle={{ fontSize: '0.75rem', color: ARGON_COLORS.text }} />
                    <Bar dataKey={inventoryMetricType === 'quantity' ? 'quantity' : 'value'} fill={ARGON_COLORS.primary} name={inventoryMetricType === 'quantity' ? 'Inventory Units' : 'Inventory Value'} radius={[4, 4, 0, 0]} />
                  </ReBarChart>
                </ResponsiveContainer>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <KPICard title="Total Offline Inventory Units" value={offlineInventoryData.reduce((sum, item) => sum + item.quantity, 0).toLocaleString()}  />
                  <KPICard title="Total Distributor Inventory" value={totalDistributorInventory.toLocaleString()}  />
                  <KPICard title="Total Retailer Inventory" value={totalRetailerInventory.toLocaleString()}  />
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Distributor Inventory (Summary)</Typography>
            <DataTable columns={distributorInventorySummaryColumns} rows={distributorInventorySummaryData} />
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Product Stock</Typography>
              <Box sx={{ display: 'flex', gap: 3 }}>
                <Box><Typography variant="body2" color="text.secondary">Total Stock Quantity</Typography><Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>{totalStockQuantity.toLocaleString()}</Typography></Box>
                <Box><Typography variant="body2" color="text.secondary">Total Stock Value</Typography><Typography variant="h6" sx={{ fontWeight: 700, color: 'success.main' }}>₹{totalStockValue.toLocaleString()}</Typography></Box>
              </Box>
            </Box>
            <DataTable columns={productStockColumns} rows={productStockData} />
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Retailer Stock</Typography>
              <Box sx={{ display: 'flex', gap: 3 }}>
                <Box><Typography variant="body2" color="text.secondary">Total Retailer Stock Qty</Typography><Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>{totalRetailerStockQuantity.toLocaleString()}</Typography></Box>
                <Box><Typography variant="body2" color="text.secondary">Total Retailer Stock Value</Typography><Typography variant="h6" sx={{ fontWeight: 700, color: 'success.main' }}>₹{totalRetailerStockValue.toLocaleString()}</Typography></Box>
              </Box>
            </Box>
            <DataTable columns={retailerStockColumns} rows={retailerStockData} />
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Distributor Inventory – Detailed</Typography>
            <DataTable columns={distributorInventoryDetailedColumns} rows={distributorInventoryDetailedData} />
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Product Inventory</Typography>
            <DataTable columns={productInventoryColumns} rows={productInventoryData} />
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Retailer Inventory – Detailed</Typography>
            <DataTable columns={retailerInventoryDetailedColumns} rows={retailerInventoryDetailedData} />
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ border: 'none', borderRadius: 2, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
          <CardContent sx={{ p: 3, backgroundColor: '#ffffff' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>Derived / Supporting Metrics</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}><KPICard title="Total Inventory Quantity" value={inventorySplitData.reduce((sum, item) => sum + item.quantity, 0).toLocaleString()}  /></Grid>
              <Grid item xs={12} sm={6} md={3}><KPICard title="Total Inventory Value" value={`₹${(totalStockValue + totalRetailerStockValue).toLocaleString()}`}  /></Grid>
              <Grid item xs={12} sm={6} md={3}><KPICard title="Online Inventory" value={inventorySplitData.find(item => item.name === 'Online')?.quantity.toLocaleString() || '0'}  /></Grid>
              <Grid item xs={12} sm={6} md={3}><KPICard title="Offline Inventory" value={inventorySplitData.find(item => item.name === 'Offline')?.quantity.toLocaleString() || '0'}  /></Grid>
              <Grid item xs={12} sm={6} md={3}><KPICard title="Distributor Inventory" value={totalDistributorInventory.toLocaleString()}  /></Grid>
              <Grid item xs={12} sm={6} md={3}><KPICard title="Retailer Inventory" value={totalRetailerInventory.toLocaleString()}  /></Grid>
              <Grid item xs={12} sm={6} md={3}><KPICard title="Average WOI" value="3.35"  /></Grid>
              <Grid item xs={12} sm={6} md={3}><KPICard title="Total Stock Quantity" value={totalStockQuantity.toLocaleString()}  /></Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    );
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5, letterSpacing: '-0.01em' }}>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Comprehensive analytics and performance metrics
        </Typography>
      </Box>

      {/* Tabs - Standalone, not in card */}
      <Tabs
        value={tabValue}
        onChange={(_e, newValue) => setTabValue(newValue)}
        sx={{
          borderBottom: 1,
          borderColor: '#e9ecef',
          mb: 2,
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 600,
            color: '#8392ab',
            minHeight: 48,
            py: 1.5,
            '&.Mui-selected': {
              color: '#5e72e4',
            },
          },
          '& .MuiTabs-indicator': {
            backgroundColor: '#5e72e4',
          },
        }}
      >
        <Tab
          icon={<Business />}
          iconPosition="start"
          label="Business"
        />
        <Tab
          icon={<Storefront />}
          iconPosition="start"
          label="Channel"
        />
        <Tab
          icon={<Inventory2 />}
          iconPosition="start"
          label="Inventory"
        />
      </Tabs>

      {/* Content Area */}
      <Box>
        {tabValue === 0 ? <BusinessDashboard /> : tabValue === 1 ? <ChannelDashboard /> : <InventoryDashboard />}
      </Box>
    </Box>
  );
};

export default Dashboard; 
