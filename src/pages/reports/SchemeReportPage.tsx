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

const SchemeReportPage = () => {
  const [filters, setFilters] = useState({
    fromDate: '',
    toDate: '',
    schemeName: '',
  });

  const columns = [
    { id: 'schemeName', label: 'Scheme Name', minWidth: 150 },
    { id: 'startDate', label: 'Start Date', minWidth: 120 },
    { id: 'endDate', label: 'End Date', minWidth: 120 },
    { id: 'participants', label: 'Participants', minWidth: 120 },
    { id: 'totalValue', label: 'Total Value', minWidth: 120, format: (value: number) => `₹${value.toLocaleString()}` },
  ];

  const mockData = [
    {
      id: '1',
      schemeName: 'Summer Sale',
      startDate: '2024-01-01',
      endDate: '2024-03-31',
      participants: 50,
      totalValue: 500000,
    },
  ];

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Scheme Report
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
              label="Scheme Name"
              value={filters.schemeName}
              onChange={(e) => setFilters({ ...filters, schemeName: e.target.value })}
              size="small"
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

export default SchemeReportPage;

