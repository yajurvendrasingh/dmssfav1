import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Grid,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import DataTable from '../../../components/common/DataTable';

const MyActivitiesPage = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const activities = [
    {
      id: '1',
      type: 'Call',
      subject: 'Follow-up on Product Demo',
      relatedTo: 'ABC Retail Store',
      dueDate: '2024-01-20',
      status: 'Pending',
      priority: 'High',
    },
    {
      id: '2',
      type: 'Meeting',
      subject: 'Price Negotiation',
      relatedTo: 'XYZ Trading',
      dueDate: '2024-01-18',
      status: 'Completed',
      priority: 'Medium',
    },
    {
      id: '3',
      type: 'Demo',
      subject: 'Product Presentation',
      relatedTo: 'Premium Electronics',
      dueDate: '2024-01-22',
      status: 'Pending',
      priority: 'High',
    },
    {
      id: '4',
      type: 'Call',
      subject: 'Order Follow-up',
      relatedTo: 'Global Distributors',
      dueDate: '2024-01-19',
      status: 'Completed',
      priority: 'Urgent',
    },
    {
      id: '5',
      type: 'Meeting',
      subject: 'Contract Discussion',
      relatedTo: 'Metro Retail Chain',
      dueDate: '2024-01-21',
      status: 'Pending',
      priority: 'High',
    },
    {
      id: '6',
      type: 'Reminder',
      subject: 'Payment Follow-up',
      relatedTo: 'City Mart',
      dueDate: '2024-01-17',
      status: 'Completed',
      priority: 'Medium',
    },
    {
      id: '7',
      type: 'Visit Follow-up',
      subject: 'Post Visit Discussion',
      relatedTo: 'Super Value Stores',
      dueDate: '2024-01-23',
      status: 'Pending',
      priority: 'Low',
    },
    {
      id: '8',
      type: 'Call',
      subject: 'Product Inquiry',
      relatedTo: 'Prime Wholesale',
      dueDate: '2024-01-20',
      status: 'Pending',
      priority: 'Medium',
    },
    {
      id: '9',
      type: 'Meeting',
      subject: 'Sales Strategy',
      relatedTo: 'Elite Trading Co.',
      dueDate: '2024-01-19',
      status: 'Completed',
      priority: 'High',
    },
    {
      id: '10',
      type: 'Demo',
      subject: 'New Product Launch',
      relatedTo: 'Best Buy Retail',
      dueDate: '2024-01-24',
      status: 'Pending',
      priority: 'Urgent',
    },
  ];

  const columns = [
    { id: 'type', label: 'Type', minWidth: 100 },
    { id: 'subject', label: 'Subject', minWidth: 200 },
    { id: 'relatedTo', label: 'Related To', minWidth: 150 },
    { id: 'dueDate', label: 'Due Date', minWidth: 120 },
    { id: 'priority', label: 'Priority', minWidth: 100 },
    { id: 'status', label: 'Status', minWidth: 100 },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.25 }}>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 700, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
            My Activities
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate('/sfa/follow-ups/create')}
            sx={{
              bgcolor: '#5e72e4',
              '&:hover': { bgcolor: '#4c63d2' },
              textTransform: 'none',
            }}
          >
            Add Activity
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Manage your follow-up activities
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
                select
                label="Type"
                defaultValue=""
                size="small"
              >
                <MenuItem value="">All Types</MenuItem>
                <MenuItem value="call">Call</MenuItem>
                <MenuItem value="meeting">Meeting</MenuItem>
                <MenuItem value="demo">Demo</MenuItem>
                <MenuItem value="reminder">Reminder</MenuItem>
              </TextField>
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
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="overdue">Overdue</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="date"
                label="Due Date"
                InputLabelProps={{ shrink: true }}
                size="small"
              />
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

export default MyActivitiesPage;

