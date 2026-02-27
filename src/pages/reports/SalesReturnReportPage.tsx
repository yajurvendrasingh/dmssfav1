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

const SalesReturnReportPage = () => {
  const [filters, setFilters] = useState({
    fromDate: '',
    toDate: '',
  });

  const columns = [
    { id: 'date', label: 'Date', minWidth: 120 },
    { id: 'returnNo', label: 'Return No', minWidth: 120 },
    { id: 'invoiceNo', label: 'Invoice No', minWidth: 120 },
    { id: 'customer', label: 'Customer', minWidth: 150 },
    { id: 'amount', label: 'Amount', minWidth: 120, format: (value: number) => `₹${value.toLocaleString()}` },
    { id: 'reason', label: 'Reason', minWidth: 150 },
  ];

  const mockData = [
    {
      id: '1',
      date: '2024-01-15',
      returnNo: 'RET-001',
      invoiceNo: 'INV-001',
      customer: 'Customer 1',
      amount: 5000,
      reason: 'Damaged goods',
    },
  ];

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Sales Return Report
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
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

export default SalesReturnReportPage;

