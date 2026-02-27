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

const FieldOrderStatusPage = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const orders = [
    {
      id: 'ORD-001',
      customer: 'ABC Retail Store',
      orderDate: '2024-01-15',
      totalAmount: '₹50,000',
      status: 'Approved',
      submittedDate: '2024-01-15',
    },
    {
      id: 'ORD-002',
      customer: 'XYZ Trading',
      orderDate: '2024-01-14',
      totalAmount: '₹75,000',
      status: 'Pending',
      submittedDate: '2024-01-14',
    },
    {
      id: 'ORD-003',
      customer: 'Premium Electronics',
      orderDate: '2024-01-13',
      totalAmount: '₹1,20,000',
      status: 'Delivered',
      submittedDate: '2024-01-13',
    },
    {
      id: 'ORD-004',
      customer: 'Global Distributors',
      orderDate: '2024-01-12',
      totalAmount: '₹90,000',
      status: 'Approved',
      submittedDate: '2024-01-12',
    },
    {
      id: 'ORD-005',
      customer: 'Metro Retail Chain',
      orderDate: '2024-01-11',
      totalAmount: '₹2,00,000',
      status: 'Pending',
      submittedDate: '2024-01-11',
    },
    {
      id: 'ORD-006',
      customer: 'City Mart',
      orderDate: '2024-01-10',
      totalAmount: '₹65,000',
      status: 'Rejected',
      submittedDate: '2024-01-10',
    },
    {
      id: 'ORD-007',
      customer: 'Super Value Stores',
      orderDate: '2024-01-09',
      totalAmount: '₹1,50,000',
      status: 'Approved',
      submittedDate: '2024-01-09',
    },
    {
      id: 'ORD-008',
      customer: 'Prime Wholesale',
      orderDate: '2024-01-08',
      totalAmount: '₹85,000',
      status: 'Delivered',
      submittedDate: '2024-01-08',
    },
    {
      id: 'ORD-009',
      customer: 'Elite Trading Co.',
      orderDate: '2024-01-07',
      totalAmount: '₹1,10,000',
      status: 'Pending',
      submittedDate: '2024-01-07',
    },
    {
      id: 'ORD-010',
      customer: 'Best Buy Retail',
      orderDate: '2024-01-06',
      totalAmount: '₹95,000',
      status: 'Approved',
      submittedDate: '2024-01-06',
    },
  ];

  const columns = [
    { id: 'id', label: 'Order ID', minWidth: 120 },
    { id: 'customer', label: 'Customer', minWidth: 150 },
    { id: 'orderDate', label: 'Order Date', minWidth: 120 },
    { id: 'totalAmount', label: 'Total Amount', minWidth: 120 },
    { id: 'status', label: 'Status', minWidth: 100 },
    { id: 'submittedDate', label: 'Submitted Date', minWidth: 140 },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Field Order Status
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Track field order status and approvals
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
                label="Status"
                defaultValue=""
                size="small"
              >
                <MenuItem value="">All Status</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="approved">Approved</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
                <MenuItem value="delivered">Delivered</MenuItem>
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
            rows={orders}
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

export default FieldOrderStatusPage;

