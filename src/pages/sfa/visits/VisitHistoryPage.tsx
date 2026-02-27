import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Grid,
} from '@mui/material';
import DataTable from '../../../components/common/DataTable';

const VisitHistoryPage = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const visits = [
    {
      id: '1',
      date: '2024-01-15',
      retailer: 'Retailer ABC',
      checkIn: '10:05 AM',
      checkOut: '11:30 AM',
      duration: '1h 25m',
      status: 'Completed',
      purpose: 'Sales Call',
    },
    {
      id: '2',
      date: '2024-01-14',
      retailer: 'Retailer XYZ',
      checkIn: '2:10 PM',
      checkOut: '3:45 PM',
      duration: '1h 35m',
      status: 'Completed',
      purpose: 'Follow-up',
    },
    {
      id: '3',
      date: '2024-01-13',
      retailer: 'Premium Electronics',
      checkIn: '11:15 AM',
      checkOut: '12:40 PM',
      duration: '1h 25m',
      status: 'Completed',
      purpose: 'Price Negotiation',
    },
    {
      id: '4',
      date: '2024-01-12',
      retailer: 'Global Distributors',
      checkIn: '9:20 AM',
      checkOut: '10:50 AM',
      duration: '1h 30m',
      status: 'Completed',
      purpose: 'Order Collection',
    },
    {
      id: '5',
      date: '2024-01-11',
      retailer: 'Metro Retail Chain',
      checkIn: '3:00 PM',
      checkOut: '4:30 PM',
      duration: '1h 30m',
      status: 'Completed',
      purpose: 'Product Launch',
    },
    {
      id: '6',
      date: '2024-01-10',
      retailer: 'City Mart',
      checkIn: '10:00 AM',
      checkOut: '11:15 AM',
      duration: '1h 15m',
      status: 'Completed',
      purpose: 'Sales Call',
    },
    {
      id: '7',
      date: '2024-01-09',
      retailer: 'Super Value Stores',
      checkIn: '2:30 PM',
      checkOut: '3:55 PM',
      duration: '1h 25m',
      status: 'Completed',
      purpose: 'Follow-up',
    },
    {
      id: '8',
      date: '2024-01-08',
      retailer: 'Prime Wholesale',
      checkIn: '4:00 PM',
      checkOut: '5:20 PM',
      duration: '1h 20m',
      status: 'Completed',
      purpose: 'Product Demo',
    },
    {
      id: '9',
      date: '2024-01-07',
      retailer: 'Elite Trading Co.',
      checkIn: '10:30 AM',
      checkOut: '11:45 AM',
      duration: '1h 15m',
      status: 'Completed',
      purpose: 'Sales Call',
    },
    {
      id: '10',
      date: '2024-01-06',
      retailer: 'Best Buy Retail',
      checkIn: '1:00 PM',
      checkOut: '2:30 PM',
      duration: '1h 30m',
      status: 'Completed',
      purpose: 'Price Negotiation',
    },
  ];

  const columns = [
    { id: 'date', label: 'Date', minWidth: 120 },
    { id: 'retailer', label: 'Retailer', minWidth: 150 },
    { id: 'checkIn', label: 'Check In', minWidth: 100 },
    { id: 'checkOut', label: 'Check Out', minWidth: 100 },
    { id: 'duration', label: 'Duration', minWidth: 100 },
    { id: 'purpose', label: 'Purpose', minWidth: 120 },
    { id: 'status', label: 'Status', minWidth: 100 },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Visit History
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          View completed visit records
        </Typography>
      </Box>

      <Card
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          mb: 1.5,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="date"
                label="From Date"
                InputLabelProps={{ shrink: true }}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="date"
                label="To Date"
                InputLabelProps={{ shrink: true }}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                select
                label="Retailer"
                defaultValue=""
                size="small"
              >
                <MenuItem value="">All Retailers</MenuItem>
                <MenuItem value="retailer1">Retailer ABC</MenuItem>
                <MenuItem value="retailer2">Retailer XYZ</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <DataTable
            columns={columns}
            rows={visits}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={(newPage: number) => setPage(newPage)}
            onRowsPerPageChange={(rowsPerPage: number) => setRowsPerPage(rowsPerPage)}
          />
        </CardContent>
      </Card>
    </Box>
  );
};

export default VisitHistoryPage;

