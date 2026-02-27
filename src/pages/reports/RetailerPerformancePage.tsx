import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  MenuItem,
} from '@mui/material';
import { Download, Print } from '@mui/icons-material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import DataTable from '../../components/common/DataTable';

const RetailerPerformancePage = () => {
  const [filters, setFilters] = useState({
    fromDate: '',
    toDate: '',
    retailerId: '',
  });

  const performanceData = [
    { retailer: 'Retailer 1', sales: 50000, orders: 25, returns: 2000 },
    { retailer: 'Retailer 2', sales: 75000, orders: 40, returns: 1500 },
    { retailer: 'Retailer 3', sales: 30000, orders: 15, returns: 3000 },
  ];

  const columns = [
    { id: 'retailer', label: 'Retailer', minWidth: 150 },
    { id: 'sales', label: 'Sales', minWidth: 120, format: (value: number) => `₹${value.toLocaleString()}` },
    { id: 'orders', label: 'Orders', minWidth: 100 },
    { id: 'returns', label: 'Returns', minWidth: 120, format: (value: number) => `₹${value.toLocaleString()}` },
  ];

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 1, fontWeight: 700, letterSpacing: '-0.01em' }}>
        Retailer Performance Report
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Analyze retailer performance metrics and sales data
      </Typography>

      <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, p: 3, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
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
          <Grid item xs={12} sm={6} md={4}>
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
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              label="Retailer"
              select
              value={filters.retailerId}
              onChange={(e) => setFilters({ ...filters, retailerId: e.target.value })}
              size="small"
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="ret1">Retailer 1</MenuItem>
              <MenuItem value="ret2">Retailer 2</MenuItem>
            </TextField>
          </Grid>
        </Grid>
        <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
          <Button variant="contained" startIcon={<Download />}>
            Export Excel
          </Button>
          <Button variant="contained" startIcon={<Print />}>
            Export PDF
          </Button>
        </Box>
      </Paper>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Sales by Retailer
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="retailer" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="sales" fill="#6366f1" name="Sales" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Orders by Retailer
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="retailer" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="orders" fill="#10b981" name="Orders" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <DataTable columns={columns} rows={performanceData} />
    </Box>
  );
};

export default RetailerPerformancePage;

