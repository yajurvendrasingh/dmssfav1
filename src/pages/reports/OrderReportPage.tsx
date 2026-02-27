import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
} from '@mui/material';
import { Download, Print } from '@mui/icons-material';
import DataTable from '../../components/common/DataTable';

const OrderReportPage = () => {
  const [filters, setFilters] = useState({
    fromDate: '',
    toDate: '',
    status: '',
  });

  const columns = [
    { id: 'orderNo', label: 'Order No', minWidth: 120 },
    { id: 'date', label: 'Date', minWidth: 120 },
    { id: 'customer', label: 'Customer', minWidth: 150 },
    { id: 'quantity', label: 'Quantity', minWidth: 100 },
    { id: 'amount', label: 'Amount', minWidth: 120, format: (value: number) => `₹${value.toLocaleString()}` },
    { id: 'status', label: 'Status', minWidth: 100 },
  ];

  const mockData = [
    {
      id: '1',
      orderNo: 'ORD-001',
      date: '2024-01-15',
      customer: 'Customer 1',
      quantity: 100,
      amount: 100000,
      status: 'Delivered',
    },
  ];

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Order Report
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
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
              label="Status"
              select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              size="small"
            >
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="delivered">Delivered</option>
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

      <DataTable columns={columns} rows={mockData} />
    </Box>
  );
};

export default OrderReportPage;

