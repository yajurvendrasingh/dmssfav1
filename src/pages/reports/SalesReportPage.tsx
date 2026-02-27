import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  MenuItem,
  Card,
  CardContent,
} from '@mui/material';
import { Download, Print } from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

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

const SalesReportPage = () => {
  const [filters, setFilters] = useState({
    fromDate: '',
    toDate: '',
    brand: '',
    category: '',
  });

  // Mock data - replace with actual API call
  const salesData = [
    { month: 'Jan', sales: 4000, target: 5000 },
    { month: 'Feb', sales: 3000, target: 5000 },
    { month: 'Mar', sales: 5000, target: 5000 },
    { month: 'Apr', sales: 4500, target: 5000 },
    { month: 'May', sales: 6000, target: 5000 },
    { month: 'Jun', sales: 5500, target: 5000 },
  ];

  const categoryData = [
    { category: 'Category 1', sales: 12000 },
    { category: 'Category 2', sales: 15000 },
    { category: 'Category 3', sales: 8000 },
  ];

  const handleExport = (format: 'pdf' | 'excel') => {
    // TODO: Implement export functionality
    console.log(`Exporting to ${format}`);
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 700, color: '#344767' }}>
        Sales Report
      </Typography>

      <Card elevation={0} sx={{ border: 'none', borderRadius: 2, mb: 3, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
        <CardContent sx={{ p: 3 }}>
        <Grid container spacing={2}>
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
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Brand"
              select
              value={filters.brand}
              onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
              size="small"
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="brand1">Brand 1</MenuItem>
              <MenuItem value="brand2">Brand 2</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Category"
              select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              size="small"
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="cat1">Category 1</MenuItem>
              <MenuItem value="cat2">Category 2</MenuItem>
            </TextField>
          </Grid>
        </Grid>
        <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
          <Button variant="contained" startIcon={<Download />} onClick={() => handleExport('excel')}>
            Export Excel
          </Button>
          <Button variant="contained" startIcon={<Print />} onClick={() => handleExport('pdf')}>
            Export PDF
          </Button>
        </Box>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ border: 'none', borderRadius: 2, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
                Monthly Sales vs Target
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={argonChartStyle.grid.stroke} />
                  <XAxis dataKey="month" stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                  <YAxis stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                  <Tooltip contentStyle={argonChartStyle.tooltip} />
                  <Legend wrapperStyle={{ fontSize: '0.75rem', color: ARGON_COLORS.text }} />
                  <Line type="monotone" dataKey="sales" stroke={ARGON_COLORS.primary} name="Sales" strokeWidth={2} dot={{ fill: ARGON_COLORS.primary, r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="target" stroke={ARGON_COLORS.success} name="Target" strokeWidth={2} dot={{ fill: ARGON_COLORS.success, r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ border: 'none', borderRadius: 2, backgroundColor: '#ffffff', boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
                Sales by Category
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={argonChartStyle.grid.stroke} />
                  <XAxis dataKey="category" stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                  <YAxis stroke={argonChartStyle.axis.stroke} style={{ fontSize: argonChartStyle.axis.fontSize }} />
                  <Tooltip contentStyle={argonChartStyle.tooltip} />
                  <Legend wrapperStyle={{ fontSize: '0.75rem', color: ARGON_COLORS.text }} />
                  <Bar dataKey="sales" fill={ARGON_COLORS.primary} name="Sales" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SalesReportPage;

