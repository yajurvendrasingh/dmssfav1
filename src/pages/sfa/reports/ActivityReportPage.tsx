import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Grid,
  Button,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import DataTable from '../../../components/common/DataTable';

const ActivityReportPage = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const activities = [
    {
      id: '1',
      type: 'Call',
      subject: 'Follow-up on Product Demo',
      relatedTo: 'ABC Retail Store',
      owner: 'John Doe',
      dueDate: '2024-01-20',
      completedDate: '2024-01-20',
      status: 'Completed',
    },
    {
      id: '2',
      type: 'Meeting',
      subject: 'Price Negotiation',
      relatedTo: 'XYZ Trading',
      owner: 'Jane Smith',
      dueDate: '2024-01-18',
      completedDate: '2024-01-18',
      status: 'Completed',
    },
    {
      id: '3',
      type: 'Demo',
      subject: 'Product Presentation',
      relatedTo: 'Premium Electronics',
      owner: 'Mike Johnson',
      dueDate: '2024-01-22',
      completedDate: '2024-01-22',
      status: 'Completed',
    },
    {
      id: '4',
      type: 'Call',
      subject: 'Order Follow-up',
      relatedTo: 'Global Distributors',
      owner: 'Sarah Williams',
      dueDate: '2024-01-19',
      completedDate: '2024-01-19',
      status: 'Completed',
    },
    {
      id: '5',
      type: 'Meeting',
      subject: 'Contract Discussion',
      relatedTo: 'Metro Retail Chain',
      owner: 'John Doe',
      dueDate: '2024-01-21',
      completedDate: '2024-01-21',
      status: 'Completed',
    },
    {
      id: '6',
      type: 'Reminder',
      subject: 'Payment Follow-up',
      relatedTo: 'City Mart',
      owner: 'Jane Smith',
      dueDate: '2024-01-17',
      completedDate: '2024-01-17',
      status: 'Completed',
    },
    {
      id: '7',
      type: 'Visit Follow-up',
      subject: 'Post Visit Discussion',
      relatedTo: 'Super Value Stores',
      owner: 'Mike Johnson',
      dueDate: '2024-01-23',
      completedDate: '2024-01-23',
      status: 'Completed',
    },
    {
      id: '8',
      type: 'Call',
      subject: 'Product Inquiry',
      relatedTo: 'Prime Wholesale',
      owner: 'Sarah Williams',
      dueDate: '2024-01-20',
      completedDate: '2024-01-20',
      status: 'Completed',
    },
    {
      id: '9',
      type: 'Meeting',
      subject: 'Sales Strategy',
      relatedTo: 'Elite Trading Co.',
      owner: 'John Doe',
      dueDate: '2024-01-19',
      completedDate: '2024-01-19',
      status: 'Completed',
    },
    {
      id: '10',
      type: 'Demo',
      subject: 'New Product Launch',
      relatedTo: 'Best Buy Retail',
      owner: 'Jane Smith',
      dueDate: '2024-01-24',
      completedDate: '2024-01-24',
      status: 'Completed',
    },
  ];

  const columns = [
    { id: 'type', label: 'Type', minWidth: 100 },
    { id: 'subject', label: 'Subject', minWidth: 200 },
    { id: 'relatedTo', label: 'Related To', minWidth: 150 },
    { id: 'owner', label: 'Owner', minWidth: 120 },
    { id: 'dueDate', label: 'Due Date', minWidth: 120 },
    { id: 'completedDate', label: 'Completed Date', minWidth: 140 },
    { id: 'status', label: 'Status', minWidth: 100 },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Activity Report
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Generate and view activity reports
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
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                select
                label="Type"
                defaultValue=""
                size="small"
              >
                <MenuItem value="">All Types</MenuItem>
                <MenuItem value="call">Call</MenuItem>
                <MenuItem value="meeting">Meeting</MenuItem>
                <MenuItem value="demo">Demo</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                select
                label="Status"
                defaultValue=""
                size="small"
              >
                <MenuItem value="">All Status</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="overdue">Overdue</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                type="date"
                label="From Date"
                InputLabelProps={{ shrink: true }}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <Button
                variant="contained"
                startIcon={<Search />}
                fullWidth
                sx={{
                  bgcolor: '#5e72e4',
                  '&:hover': { bgcolor: '#4c63d2' },
                  textTransform: 'none',
                  height: '40px',
                }}
              >
                Search
              </Button>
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
            rows={activities}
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

export default ActivityReportPage;

