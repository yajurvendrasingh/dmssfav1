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

const ProductivityReportPage = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const productivity = [
    {
      id: '1',
      salesperson: 'John Doe',
      totalVisits: 25,
      completedVisits: 20,
      visitCompliance: '80%',
      totalLeads: 15,
      convertedLeads: 5,
      conversionRate: '33%',
      totalOrders: 12,
      orderValue: '₹6,00,000',
    },
    {
      id: '2',
      salesperson: 'Jane Smith',
      totalVisits: 30,
      completedVisits: 28,
      visitCompliance: '93%',
      totalLeads: 18,
      convertedLeads: 7,
      conversionRate: '39%',
      totalOrders: 15,
      orderValue: '₹8,50,000',
    },
    {
      id: '3',
      salesperson: 'Mike Johnson',
      totalVisits: 22,
      completedVisits: 18,
      visitCompliance: '82%',
      totalLeads: 12,
      convertedLeads: 4,
      conversionRate: '33%',
      totalOrders: 10,
      orderValue: '₹5,20,000',
    },
    {
      id: '4',
      salesperson: 'Sarah Williams',
      totalVisits: 28,
      completedVisits: 25,
      visitCompliance: '89%',
      totalLeads: 20,
      convertedLeads: 8,
      conversionRate: '40%',
      totalOrders: 18,
      orderValue: '₹9,80,000',
    },
    {
      id: '5',
      salesperson: 'David Brown',
      totalVisits: 20,
      completedVisits: 16,
      visitCompliance: '80%',
      totalLeads: 10,
      convertedLeads: 3,
      conversionRate: '30%',
      totalOrders: 8,
      orderValue: '₹4,50,000',
    },
    {
      id: '6',
      salesperson: 'Emily Davis',
      totalVisits: 32,
      completedVisits: 30,
      visitCompliance: '94%',
      totalLeads: 22,
      convertedLeads: 10,
      conversionRate: '45%',
      totalOrders: 20,
      orderValue: '₹11,20,000',
    },
    {
      id: '7',
      salesperson: 'Robert Wilson',
      totalVisits: 24,
      completedVisits: 21,
      visitCompliance: '88%',
      totalLeads: 14,
      convertedLeads: 6,
      conversionRate: '43%',
      totalOrders: 13,
      orderValue: '₹7,30,000',
    },
    {
      id: '8',
      salesperson: 'Lisa Anderson',
      totalVisits: 26,
      completedVisits: 23,
      visitCompliance: '88%',
      totalLeads: 16,
      convertedLeads: 6,
      conversionRate: '38%',
      totalOrders: 14,
      orderValue: '₹7,80,000',
    },
    {
      id: '9',
      salesperson: 'James Taylor',
      totalVisits: 18,
      completedVisits: 15,
      visitCompliance: '83%',
      totalLeads: 9,
      convertedLeads: 2,
      conversionRate: '22%',
      totalOrders: 7,
      orderValue: '₹3,90,000',
    },
    {
      id: '10',
      salesperson: 'Maria Garcia',
      totalVisits: 29,
      completedVisits: 27,
      visitCompliance: '93%',
      totalLeads: 19,
      convertedLeads: 9,
      conversionRate: '47%',
      totalOrders: 17,
      orderValue: '₹9,50,000',
    },
  ];

  const columns = [
    { id: 'salesperson', label: 'Salesperson', minWidth: 150 },
    { id: 'totalVisits', label: 'Total Visits', minWidth: 100 },
    { id: 'completedVisits', label: 'Completed', minWidth: 100 },
    { id: 'visitCompliance', label: 'Compliance %', minWidth: 120 },
    { id: 'totalLeads', label: 'Total Leads', minWidth: 100 },
    { id: 'convertedLeads', label: 'Converted', minWidth: 100 },
    { id: 'conversionRate', label: 'Conversion %', minWidth: 120 },
    { id: 'totalOrders', label: 'Total Orders', minWidth: 100 },
    { id: 'orderValue', label: 'Order Value', minWidth: 120 },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Productivity Report
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Track sales force productivity metrics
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
                label="Team"
                defaultValue=""
                size="small"
              >
                <MenuItem value="">All Teams</MenuItem>
                <MenuItem value="north">North Zone</MenuItem>
                <MenuItem value="south">South Zone</MenuItem>
              </TextField>
            </Grid>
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
            rows={productivity}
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

export default ProductivityReportPage;

